// SPDX-License-Identifier: GPL-3.0-only
// One row per active card and study day. Any failure makes the day a fail,
// just like Custom Stats. Introductions have their own return pattern.
const forecastDaysAhead = 14;
const paceDays = 14;
const sampleDays = 28;
const minimumStarts = 14;
// Cards already scheduled a week from now rarely have a one-day interval.
// Match them to past study gaps of a similar length before estimating returns.
const gaps = [1, 3, 7, 19, Infinity];
const gapGroup = days => gaps.findIndex(limit => days <= limit);
const series = () => Array(forecastDaysAhead + 1).fill(0);

function readForecast(db, language, deckId, today) {
  const all = deckId === APP_SETTINGS.DEFAULT_DECK_ID;
  const filter = `JOIN deck d ON d.id = c.deckId
    WHERE d.lang = ? AND d.del = 0 AND c.del = 0 AND c.seedDel = 0 AND c.suspended = 0
    ${all ? '' : 'AND c.deckId = ?'}`;
  const query = (sql, ...args) =>
    db.exec(sql, [language, ...(all ? [] : [deckId]), ...args])[0]?.values || [];
  try {
    const days = query(`SELECT CAST(r.cardId AS TEXT), r.day, MIN(r.type), COUNT(*),
        MAX(CASE WHEN c.interval > 0 THEN c.balancedDue END), MIN(NULLIF(r.type, 0))
      FROM review r JOIN card c ON c.id = r.cardId ${filter}
      AND r.del = 0 AND r.type IN (0,1,2) AND r.day BETWEEN ? AND ?
      GROUP BY r.cardId, r.day ORDER BY r.cardId, r.day`,
      today - sampleDays - forecastDaysAhead - gaps.at(-2), today);
    // Compare actual study gaps on both sides. A balanced date or a
    // backlog can put a card in a different bucket than its nominal interval.
    const scheduled = gaps.map(series), lastDay = new Map();
    for (const [id, day, , , due] of days) {
      if (due > 0 && due <= today + forecastDaysAhead) lastDay.set(id, day);
    }
    for (const [id, due, interval] of query(`SELECT CAST(c.id AS TEXT), c.balancedDue, c.interval
      FROM card c ${filter} AND c.interval > 0 AND c.balancedDue > 0 AND c.balancedDue <= ?`,
      today + forecastDaysAhead)) {
      const offset = Math.max(0, due - today);
      const gap = lastDay.has(id) ? today + offset - lastDay.get(id) : Math.max(offset, interval);
      scheduled[gapGroup(gap)][offset]++;
    }
    // During a break from new cards, recent introductions may provide no
    // evidence about returns. Sample older first studies with complete follow-up,
    // outside the recent window. Never add them to the current starting pace.
    const olderStarts = () => query(`WITH starts AS (
        SELECT r.cardId, MIN(r.day) AS firstDay
        FROM review r JOIN card c ON c.id = r.cardId ${filter}
        AND r.type = 0 AND r.del = 0 AND r.day BETWEEN ? AND ?
        GROUP BY r.cardId ORDER BY firstDay DESC, r.cardId DESC LIMIT 200
      )
      SELECT r.day - s.firstDay, COUNT(DISTINCT r.cardId), COUNT(*)
      FROM review r JOIN starts s ON s.cardId = r.cardId
      WHERE r.del = 0 AND r.type IN (0,1,2) AND r.day BETWEEN s.firstDay AND s.firstDay + ?
      GROUP BY 1 ORDER BY 1`,
      today - 180, today - sampleDays - forecastDaysAhead - 1, forecastDaysAhead);
    return fitForecast(days, today, scheduled, olderStarts, forecastSettings(language, today));
  } catch (error) {
    logger.warn("Cards Due forecast unavailable", error);
    return null; // Never hide the original scheduled chart on a schema change.
  }
}

// Yesterday gets 4x the baseline, day four 2.5x and day seven 1.75x.
// Reuse these weights across the entire collection.
const recency = Array.from({length: sampleDays + forecastDaysAhead + 1},
  (_, age) => 1 + 3 * 2 ** (-(age - 1) / 3));

// Estimate the next date separately for each study gap and grade. For a
// sparse group, fall back to complete historical follow-ups of the same card.
function fitForecast(days, today, scheduled, olderStarts, settings = {}) {
  const cohort = () => ({
    recent: 0, weighted: 0, samples: series(), seen: series(), cards: series(), reviews: series(),
    old: series(), decisions: 0, next: series(), nextWeight: 0
  });
  const groups = gaps.map(() => [cohort(), cohort()]);
  const fresh = cohort();
  let startedToday = 0, starts28 = 0, oldest = 0;
  let graded = 0, correct = 0;
  for (let i = 0; i < days.length; i++) {
    const [id, day, type, , booked, grade = type] = days[i];
    const age = today - day;
    if (age < 0 || age > sampleDays + forecastDaysAhead) continue;
    const prev = days[i - 1];
    const gap = prev && prev[0] === id ? day - prev[1] : Infinity;
    const bucket = groups[gapGroup(gap)];
    const g = type === 0 ? fresh : bucket[type - 1];
    const weight = recency[Math.max(1, age)];
    const next = days[i + 1];
    // Today's grades are incomplete, but a newly assigned future date
    // already tells us about spacing. A later study supersedes a booking.
    if (type && age <= 7 && (!settings.previous || day >= settings.since)) {
      const interval = next && next[0] === id ? next[1] - day : booked >= today ? booked - day : 0;
      if (Number.isInteger(interval) && interval > 0) {
        g.decisions++;
        g.nextWeight += weight; // Includes cards scheduled beyond the horizon.
        if (interval <= forecastDaysAhead) g.next[interval] += weight;
      }
    }
    if (!age) {
      if (type === 0) startedToday++;
      continue;
    }
    if (type === 0 && age <= 28) starts28++;
    oldest = Math.max(oldest, age);
    if (age <= paceDays) {
      if (type === 0) fresh.recent++;
      // A type 0 introduction on the same day must not mask a real grade.
      if (grade) {
        graded++;
        if (grade === 2) correct++;
        bucket[grade - 1].recent++;
        bucket[grade - 1].weighted += weight;
      }
    }
    // Historical fallback counts a card at most once per future day.
    // The sample includes cards that did not come back.
    for (let lag = Math.max(0, age - sampleDays); lag <= forecastDaysAhead && lag < age; lag++) {
      g.samples[lag]++;
      g.seen[lag] += recency[age - lag];
    }
    for (let j = i; j < days.length && days[j][0] === id; j++) {
      const lag = days[j][1] - day;
      if (lag > forecastDaysAhead || lag >= age) break;
      if (age - lag > sampleDays) continue;
      const w = recency[age - lag];
      g.cards[lag] += w;
      g.reviews[lag] += w * days[j][3];
      if (settings.previous && day < settings.since) g.old[lag] += w;
    }
  }
  if (oldest <= 7 || graded < 14) return null;
  const fails = groups.reduce((sum, [fail]) => sum + fail.weighted, 0);
  const passes = groups.reduce((sum, [, ok]) => sum + ok.weighted, 0);
  const pass = passes / (passes + fails);
  const n = Math.min(forecastDaysAhead, oldest - 1);
  const cards = series(), reviews = series();
  const spacing = spacingRatio(settings);
  // Measured recall drives grades. The FSRS target changes spacing only.
  // Shrink small samples toward the measured rate across the selected decks.
  const profiles = groups.map(([failed, passed], k) => {
    const count = passed.recent + failed.recent;
    const observed = passed.weighted / (failed.weighted + passed.weighted || 1);
    const rate = (observed * count + 10 * pass) / (count + 10);
    const nearest = groups.map((_, i) => i).sort((a, b) => Math.abs(a - k) - Math.abs(b - k));
    const visits = series(), attempts = series(), first = series();
    for (const [outcome, probability] of [[0, 1 - rate], [1, rate]]) {
      const recent = groups[k][outcome];
      // Fourteen comparable decisions give the new schedule half the weight.
      // With plentiful evidence the old schedule should no longer dominate.
      const blend = recent.decisions / (recent.decisions + 14);
      for (let lag = 0; lag <= n; lag++) {
        const match = nearest.find(i => groups[i][outcome].seen[lag]);
        const g = groups[match ?? k][outcome];
        const perCard = g.reviews[lag] / (g.cards[lag] || 1) || 1;
        if (!lag) {
          attempts[0] += probability * perCard;
          continue;
        }
        first[lag] += probability * blend * recent.next[lag] / (recent.nextWeight || 1);
        const history = probability * (1 - blend) / (g.seen[lag] || 1);
        const shift = outcome ? g.old[lag] * history : 0;
        const same = g.cards[lag] * history - shift;
        visits[lag] += same;
        attempts[lag] += same * perCard;
        if (shift) {
          const adjusted = 1 + (lag - 1) * spacing;
          const lo = Math.floor(adjusted);
          for (const day of [lo, lo + 1]) {
            if (day > n) continue;
            const part = shift * (1 - Math.abs(day - adjusted));
            visits[day] += part;
            attempts[day] += part * perCard;
          }
        }
      }
    }
    visits[0] = 1;
    return {visits, attempts, first};
  });
  // Each recent decision sends a card to ONE next date. Only that first
  // return continues through the model, now with its new gap and pass rate.
  // The alternative historical curve already includes all subsequent visits.
  for (let lag = 0; lag <= n; lag++) {
    for (const [k, {visits, attempts, first}] of profiles.entries()) {
      for (let step = 1; step <= lag; step++) {
        const next = profiles[gapGroup(step)];
        visits[lag] += first[step] * next.visits[lag - step];
        attempts[lag] += first[step] * next.attempts[lag - step];
      }
      const divisor = Math.max(1, visits[lag]);
      visits[lag] /= divisor;
      attempts[lag] /= divisor;
      for (let day = lag; day <= n; day++) {
        cards[day] += scheduled[k][day - lag] * visits[lag];
        reviews[day] += scheduled[k][day - lag] * attempts[lag];
      }
    }
  }
  let usedOlder = false;
  if (olderStarts && fresh.samples.slice(1, n + 1).some(v => v < minimumStarts)) {
    const older = olderStarts();
    const starts = older[0]?.[1] || 0; // At lag zero every introduction is present.
    if (starts) {
      for (let lag = 0; lag <= n; lag++) {
        if (fresh.samples[lag] >= minimumStarts) continue;
        const row = older.find(([offset]) => offset === lag);
        fresh.samples[lag] += starts;
        fresh.seen[lag] += starts;
        fresh.cards[lag] += row?.[1] || 0;
        fresh.reviews[lag] += row?.[2] || 0;
        usedOlder = true;
      }
    }
  }
  const sparseStarts = fresh.samples.slice(1, n + 1).some(v => v < minimumStarts);
  return {
    settings, pass, graded, correct, usedOlder, sparseStarts, started: fresh.recent / paceDays, started28: starts28 / 28, startedToday,
    cards: cards.slice(0, n + 1), reviews: reviews.slice(0, n + 1),
    newCards: fresh.cards.map((v, i) => i ? v / (fresh.seen[i] || 1) : 1),
    newReviews: fresh.reviews.map((v, i) => v / (fresh.seen[i] || 1) || (i ? 0 : 1))
  };
}

function projectDue(model, pace) {
  if (!model) return null;
  const cards = model.cards.slice(), reviews = model.reviews.slice();
  for (let day = 0; day < cards.length; day++) {
    // Today's completed studies already have new due dates in the schedule.
    const starts = day ? pace : Math.max(0, pace - model.startedToday);
    for (let lag = 0; day + lag < cards.length; lag++) {
      cards[day + lag] += starts * model.newCards[lag];
      reviews[day + lag] += starts * model.newReviews[lag];
    }
  }
  // The forecast starts tomorrow. Today's bar keeps its original meaning.
  cards[0] = reviews[0] = null;
  return { cards: cards.map(v => v === null ? null : Math.round(v)),
           reviews: reviews.map(v => v === null ? null : Math.round(v)) };
}
