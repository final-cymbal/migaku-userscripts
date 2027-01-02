// SPDX-License-Identifier: GPL-3.0-only
// Reuse the open Custom Stats database. One outcome per card and study day.
// Use the earliest attempt to group by local time, never the successful retry.
function readAccuracy(db, lang, deck, start, end) {
  const cols = new Set(db.exec('PRAGMA table_info(review)')[0].values.map(row => row[1].toLowerCase()));
  // MIN ignores NULL. If the first grade lacks a timestamp this could put a
  // morning miss in the evening bucket of its retry. Only use complete columns.
  const stamps = ['created', 'timestamp', 'reviewtime', 'id'].filter(name => cols.has(name))
    .map(name => ', MIN(COALESCE(r.' + name + ', 0))').join('');
  const all = deck === APP_SETTINGS.DEFAULT_DECK_ID;
  const source = cols.has('deckid') ? 'JOIN deck d ON d.id = r.deckId' :
    'JOIN card c ON c.id = r.cardId JOIN deck d ON d.id = c.deckId';
  const sql = `SELECT r.day, MIN(r.type)${stamps}
    FROM review r ${source}
    WHERE d.lang = ? AND r.del = 0 AND r.type IN (1,2) AND r.day BETWEEN ? AND ?
    ${all ? '' : 'AND d.id IN (SELECT value FROM json_each(?))'}
    GROUP BY r.day, r.cardId`;
  const values = db.exec(sql, [lang, start, end, ...(all ? [] : [deck])])[0]?.values || [];
  const empty = () => ({total:0, misses:0});
  const days = Array.from({length:end-start+1}, empty);
  const times = Array.from({length:4}, empty);
  const total = empty(), timed = empty();
  function add(row, grade) {
    row.total++;
    if (grade === 1) row.misses++;
  }
  for (const [day, grade, ...candidates] of values) {
    add(days[end-day], grade);
    add(total, grade);
    // Current review IDs are time-based. Ignore counters, sync times and
    // old/imported timestamps that cannot be tied to the saved study day.
    for (const raw of candidates) {
      if (!Number.isFinite(raw) || raw < 1e9) continue;
      const date = new Date(raw < 1e11 ? raw * 1000 : raw >= 1e15 ? raw / 1000 : raw);
      if (getChartDayNumber(getStudyDate(date)) !== day) continue;
      add(times[Math.floor(date.getHours()/6)], grade);
      add(timed, grade);
      break;
    }
  }
  return {days, times, total, timed};
}

// A separate panel leaves every saved grid position intact.
const ReviewAccuracy = {
  setup() {
    const {h, ref, shallowRef, watch} = vue;
    const app = useAppStore();
    const today = getChartDayNumber(getStudyDate());
    const length = ref(7), end = ref(today), byTime = ref(false);
    const data = shallowRef(null);
    const start = () => end.value - length.value + 1;
    watch([() => app.language, () => app.selectedDeckId, end, length], async ([lang, deck], _, cleanup) => {
      let cancelled = false;
      cleanup(() => { cancelled = true; });
      data.value = null;
      if (!lang) return;
      try {
        const db = await loadDatabase();
        if (!cancelled) data.value = readAccuracy(db, lang, deck, start(), end.value);
      } catch {
        if (!cancelled) data.value = false;
      }
    }, {immediate:true});
    const format = opts => new Intl.DateTimeFormat('en-GB', {...opts, timeZone:'UTC'});
    const period = format({day:'numeric', month:'short', year:'numeric'});
    const weekday = format({weekday:'short', day:'numeric'});
    const date = day => new Date(EPOCH + day * DAY_IN_MS);
    const hours = [['Night','00–06'], ['Morning','06–12'], ['Afternoon','12–18'], ['Evening','18–24']];
    function row(name, values, detail) {
      const {total, misses} = values;
      const [correct, incorrect] = accuracyPercentages(total, misses);
      return h('tr', {class: name === 'Today' ? 'is-today' : ''}, [
        h('th', {scope:'row'}, [name, detail && h('small', detail)]),
        h('td', {class:'MCS__split'}, [h('i', {style:total ? {'--pass':correct} : {}, 'aria-hidden':'true'})]),
        h('td', {class:total ? 'is-correct' : ''}, [correct, total ? h('small', String(total-misses)) : null]),
        h('td', {class:total ? 'is-incorrect' : ''}, [incorrect, total ? h('small', String(misses)) : null]),
        h('td', String(total))
      ]);
    }
    function table(sample) {
      const timed = byTime.value;
      const count = timed ? sample.timed : sample.total;
      if (!count.total) return h('p', timed && sample.total.total ?
        'Review times are unavailable for this period. Daily results are still available.' :
        'No graded reviews in this period.');
      return [
        h('div', {class:'MCS__accuracyRows'}, [h('table', {'aria-label':timed ? 'Accuracy by local time' : 'Daily review accuracy'}, [
          h('thead', [h('tr', [timed ? 'Time' : 'Day', '', 'Correct', 'Incorrect', 'Cards'].map(label =>
            h('th', {scope:'col'}, label)))]),
          h('tbody', timed ? [1,2,3,0].map(i => row(hours[i][0], sample.times[i], hours[i][1])) :
            sample.days.map((values,i) => row(end.value-i === today ? 'Today' : weekday.format(date(end.value-i)), values))),
          h('tfoot', [row('Overall', count)])
        ])]),
        h('p', timed ? 'Local time of the first review · ' + count.total + ' of ' + sample.total.total + ' cards timed.' :
          'Each card counts once a day. A miss still counts after a successful retry.')
      ];
    }
    const toggle = (label, time) => h('button', {type:'button', 'aria-pressed':byTime.value === time,
      onClick:() => { byTime.value = time; }}, label);
    const page = (label, change, disabled) => h('button', {type:'button', 'aria-label':label, disabled,
      onClick:() => { end.value = Math.min(today, end.value + change * length.value); }}, change < 0 ? '‹' : '›');
    return () => h('section', {class:'MCS__accuracy', 'data-theme':app.theme, 'aria-label':'Review accuracy'}, [
      h('header', [h('strong','Review accuracy'), h('div',[toggle('Daily',false),toggle('By time',true)])]),
      h('div', {class:'MCS__accuracyNav'}, [
        page('Previous period',-1,start()<=0),
        h('span', period.formatRange(date(start()),date(end.value))),
        page('Next period',1,end.value>=today),
        h('select', {'aria-label':'Days per period', value:length.value,
          onChange:e => { length.value=Number(e.target.value); end.value=today; }},
          [7,28].map(n => h('option',{value:n},n+' days')))
      ]),
      data.value ? table(data.value) : h('p', data.value === false ? 'Review history unavailable. Try again after syncing.' : 'Reading review history…')
    ]);
  }
};
