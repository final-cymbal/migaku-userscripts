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

function readForecast(db, language, deckId, date, today) {
  const all = deckId === APP_SETTINGS.DEFAULT_DECK_ID;
  const filter = `JOIN deck d ON d.id = c.deckId
    WHERE d.lang = ? AND d.del = 0 AND c.del = 0 AND c.seedDel = 0 AND c.suspended = 0
    ${all ? '' : 'AND c.deckId = ?'}`;
  const query = (sql, ...args) =>
    db.exec(sql, [language, ...(all ? [] : [deckId]), ...args])[0]?.values || [];
  const boundary = offset => {
    const d = new Date(date);
    d.setDate(d.getDate() + offset);
    return d.setHours(STUDY_ROLLOVER_HOUR, 0, 0, 0);
  };
  try {
    const days = query(`SELECT CAST(r.cardId AS TEXT), r.day, MIN(r.type), COUNT(*),
        MAX(CASE WHEN c.interval > 0 THEN c.balancedDue END)
      FROM review r JOIN card c ON c.id = r.cardId ${filter}
      AND r.del = 0 AND r.type IN (0,1,2) AND r.day BETWEEN ? AND ?
      GROUP BY r.cardId, r.day ORDER BY r.cardId, r.day`,
      today - sampleDays - forecastDaysAhead - gaps.at(-2), today);
    // Count created cards separately from actual starts (including Academy).
    const [[added]] = query(`SELECT COUNT(*) FROM card c ${filter}
      AND (c.lessonId IS NULL OR c.lessonId = '') AND c.created >= ? AND c.created < ?`,
      boundary(-paceDays), boundary(0));
    const scheduled = gaps.map(series);
    for (const [due, interval, count] of query(`SELECT c.balancedDue, c.interval, COUNT(*)
      FROM card c ${filter} AND c.interval > 0 AND c.balancedDue > 0 AND c.balancedDue <= ?
      GROUP BY c.balancedDue, c.interval`, today + forecastDaysAhead)) {
      scheduled[gapGroup(interval)][Math.max(0, due - today)] += count;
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
    return fitForecast(days, today, added, scheduled, olderStarts, forecastSettings(language, today));
  } catch (error) {
    logger.warn("Cards Due forecast unavailable", error);
    return null; // Never hide the original scheduled chart on a schema change.
  }
}

// Yesterday gets 4x the baseline, day four 2.5x and day seven 1.75x.
// Reuse these weights across the entire collection.
const recency = Array.from({length: sampleDays + forecastDaysAhead + 1},
  (_, age) => 1 + 3 * 2 ** (-(age - 1) / 3));

// Measure the chance of seeing the same card on each subsequent day, not
// merely its next interval. Only originally scheduled cards and new starts
// seed a forecast. A predicted return must never seed another return.
function fitForecast(days, today, added, scheduled, olderStarts, settings = {}) {
  const cohort = () => ({
    recent: 0, weighted: 0, samples: series(), seen: series(), cards: series(), reviews: series(),
    first: series(), earlier: series(), old: series(), decisions: 0, next: series(), nextWeight: 0
  });
  const groups = gaps.map(() => [cohort(), cohort()]);
  const fresh = cohort();
  let startedToday = 0, oldest = 0;
  for (let i = 0; i < days.length; i++) {
    const [id, day, type, , booked] = days[i];
    const age = today - day;
    if (!age) {
      if (type === 0) startedToday++;
      continue;
    }
    if (age < 0 || age > sampleDays + forecastDaysAhead) continue;
    oldest = Math.max(oldest, age);
    const prev = days[i - 1];
    const gap = prev && prev[0] === id ? day - prev[1] : Infinity;
    const g = type === 0 ? fresh : groups[gapGroup(gap)][type - 1];
    const weight = recency[age];
    if (age <= paceDays) {
      g.recent++;
      g.weighted += weight;
    }
    const next = days[i + 1];
    const observed = next && next[0] === id ? next[1] - day : Infinity;
    // The latest review already has a next due date. Use it as evidence
    // of spacing, never as an extra card. Ignore overdue and missing dates.
    if (type && age <= 7 && (observed < Infinity || (booked > 0 && booked >= today)) &&
        (!settings.previous || day >= settings.since)) {
      const interval = observed < Infinity ? observed : booked - day;
      g.decisions++;
      g.nextWeight += weight;
      if (Number.isInteger(interval) && interval <= forecastDaysAhead) g.next[interval] += weight;
    }
    // Include only complete follow-ups. Weight the day the return would
    // have happened, including when it did not happen.
    for (let lag = Math.max(0, age - sampleDays); lag <= forecastDaysAhead && lag < age; lag++) {
      const w = recency[age - lag];
      g.samples[lag]++;
      g.seen[lag] += w;
      if (observed < lag) g.earlier[lag] += w;
      if (observed === lag) g.first[lag] += w;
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
  const fails = groups.reduce((sum, [fail]) => sum + fail.weighted, 0);
  const passes = groups.reduce((sum, [, ok]) => sum + ok.weighted, 0);
  const total = groups.reduce((sum, [fail, ok]) => sum + fail.recent + ok.recent, 0);
  if (oldest <= 7 || total < 14) return null;
  const pass = passes / (passes + fails);
  const n = Math.min(forecastDaysAhead, oldest - 1);
  const cards = series(), reviews = series();
  const spacing = spacingRatio(settings);
  // Blend small groups towards recent performance. The target is a weak
  // prior for future passes, never a replacement for measured recall.
  for (const [k, [failed, passed]] of groups.entries()) {
    const count = passed.recent + failed.recent;
    const observed = passed.weighted / (failed.weighted + passed.weighted || 1);
    const measured = (observed * count + 10 * pass) / (count + 10);
    const rate = settings.target ? 0.8 * measured + 0.2 * settings.target / 100 : measured;
    const due = scheduled[k];
    const nearest = groups.map((_, i) => i).sort((a, b) => Math.abs(a - k) - Math.abs(b - k));
    for (const [outcome, weight] of [[0, 1 - rate], [1, rate]]) {
      const curve = series(), attempts = series();
      let earlier = 0;
      const recent = groups[k][outcome];
      const blend = 0.65 * recent.decisions / (recent.decisions + 30);
      for (let lag = 0; lag <= n; lag++) {
        const match = nearest.find(i => groups[i][outcome].seen[lag]);
        const g = groups[match ?? k][outcome];
        const perCard = g.reviews[lag] / (g.cards[lag] || 1) || 1;
        if (!lag) {
          curve[0] = 1;
          attempts[0] = perCard;
          continue;
        }
        // Recent first returns plus the historical probability of another
        // visit given an earlier return. They replace part of the old estimate.
        const first = recent.next[lag] / (recent.nextWeight || 1);
        const again = g.earlier[lag] ? Math.max(0, g.cards[lag] - g.first[lag]) / g.earlier[lag] : 0;
        const history = (1 - blend) / (g.seen[lag] || 1);
        const shift = outcome ? g.old[lag] * history : 0;
        const same = g.cards[lag] * history - shift + blend * (first + earlier * again);
        earlier += first;
        curve[lag] += same;
        attempts[lag] += same * perCard;
        if (shift) {
          // Move only older successful review predictions. Preserve the
          // one-day step and spread fractional intervals across adjacent days.
          const adjusted = 1 + (lag - 1) * spacing;
          const lo = Math.floor(adjusted);
          for (const day of [lo, lo + 1]) {
            if (day > n) continue;
            const part = shift * (1 - Math.abs(day - adjusted));
            curve[day] += part;
            attempts[day] += part * perCard;
          }
        }
      }
      for (let lag = 0; lag <= n; lag++) {
        // At most one distinct encounter per source card on any given day.
        const divisor = Math.max(1, curve[lag]);
        for (let day = lag; day <= n; day++) {
          const base = due[day - lag] * weight / divisor;
          cards[day] += base * curve[lag];
          reviews[day] += base * attempts[lag];
        }
      }
    }
  }
  let usedOlder = false;
  if (olderStarts && (added || fresh.recent) && fresh.samples.slice(1, n + 1).some(v => v < minimumStarts)) {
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
    settings, pass, usedOlder, sparseStarts, started: fresh.recent / paceDays, added: added / paceDays, startedToday,
    cards: cards.slice(0, n + 1), reviews: reviews.slice(0, n + 1),
    newCards: fresh.cards.map((v, i) => i ? v / (fresh.seen[i] || 1) : 1),
    newReviews: fresh.reviews.map((v, i) => v / (fresh.seen[i] || 1) || (i ? 0 : 1))
  };
}

function projectDue(model, mode) {
  if (!model) return null;
  const pace = mode === "none" ? 0 : model[mode];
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
