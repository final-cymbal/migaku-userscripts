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
    const days = query(`SELECT CAST(r.cardId AS TEXT), r.day, MIN(r.type), COUNT(*)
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
    return fitForecast(days, today, added, scheduled, olderStarts);
  } catch (error) {
    logger.warn("Cards Due forecast unavailable", error);
    return null; // Never hide the original scheduled chart on a schema change.
  }
}

// Measure the chance of seeing the same card on each subsequent day, not
// merely its next interval. Only originally scheduled cards and new starts
// seed a forecast. A predicted return must never seed another return.
function fitForecast(days, today, added, scheduled, olderStarts) {
  const cohort = () => ({ recent: 0, seen: series(), cards: series(), reviews: series() });
  const groups = gaps.map(() => [cohort(), cohort()]); // fail, pass
  const fresh = cohort();
  let startedToday = 0, oldest = 0;
  for (let i = 0; i < days.length; i++) {
    const [id, day, type] = days[i];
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
    if (age <= paceDays) g.recent++;
    // Use up to 28 complete, observable source days for each lag. Count a
    // missing return as zero, but never treat an unfinished day as a miss.
    for (let lag = Math.max(0, age - sampleDays); lag <= forecastDaysAhead && lag < age; lag++)
      g.seen[lag]++;
    for (let j = i; j < days.length && days[j][0] === id; j++) {
      const lag = days[j][1] - day;
      if (lag > forecastDaysAhead || lag >= age) break;
      if (age - lag > sampleDays) continue;
      g.cards[lag]++;
      g.reviews[lag] += days[j][3];
    }
  }
  const fails = groups.reduce((sum, [fail]) => sum + fail.recent, 0);
  const passes = groups.reduce((sum, [, ok]) => sum + ok.recent, 0);
  if (oldest <= 7 || passes + fails < 14) return null;
  const pass = passes / (passes + fails);
  const n = Math.min(forecastDaysAhead, oldest - 1);
  const cards = series(), reviews = series();
  // Blend small groups towards the deck's recent pass rate. When there is
  // no history for an outcome, borrow the closest group with observations.
  for (const [k, [failed, passed]] of groups.entries()) {
    const rate = (passed.recent + 10 * pass) / (failed.recent + passed.recent + 10);
    const due = scheduled[k];
    const nearest = groups.map((_, i) => i).sort((a, b) => Math.abs(a - k) - Math.abs(b - k));
    for (let lag = 0; lag <= n; lag++) {
      for (const [outcome, weight] of [[0, 1 - rate], [1, rate]]) {
        const match = nearest.find(i => groups[i][outcome].seen[lag]);
        const g = groups[match ?? k][outcome];
        const chance = g.seen[lag] ? g.cards[lag] / g.seen[lag] : 0;
        const attempts = g.seen[lag] ? g.reviews[lag] / g.seen[lag] : 0;
        for (let day = lag; day <= n; day++) {
          const base = due[day - lag] * weight;
          cards[day] += lag ? base * chance : base;
          reviews[day] += base * (lag ? attempts : Math.max(1, attempts));
        }
      }
    }
  }
  let usedOlder = false;
  if (olderStarts && (added || fresh.recent) && fresh.seen.slice(1, n + 1).some(v => v < minimumStarts)) {
    const older = olderStarts();
    const starts = older[0]?.[1] || 0; // At lag zero every introduction is present.
    if (starts) {
      for (let lag = 0; lag <= n; lag++) {
        if (fresh.seen[lag] >= minimumStarts) continue;
        const row = older.find(([offset]) => offset === lag);
        fresh.seen[lag] += starts;
        fresh.cards[lag] += row?.[1] || 0;
        fresh.reviews[lag] += row?.[2] || 0;
        usedOlder = true;
      }
    }
  }
  const sparseStarts = fresh.seen.slice(1, n + 1).some(v => v < minimumStarts);
  return {
    pass, usedOlder, sparseStarts, started: fresh.recent / paceDays, added: added / paceDays, startedToday,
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
