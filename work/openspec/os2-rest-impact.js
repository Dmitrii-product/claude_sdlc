'use strict';
// OS2 evidence: what `add-rest-between-shifts` would do to app/data/seed.json.
// Run from the repo root: node work/openspec/os2-rest-impact.js
//
// Rest = next shift's start − previous shift's end, on actual date-times
// (an overnight shift ends the next day, as in fix-overnight-shift-overlap / WX-215).
// Rule under review: rest < 10 h is a violation (proposal "What Changes", delta shift-assignment line 4).

const path = require('path');
const seed = require(path.join(__dirname, '../../app/data/seed.json'));

const MIN_REST_H = 10;
const toMin = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const abs = (s) => {
  const day = Date.parse(`${s.date}T00:00:00Z`) / 60000;
  const st = day + toMin(s.start);
  let en = day + toMin(s.end);
  if (en <= st) en += 24 * 60; // overnight
  return { st, en };
};
const fmt = (s) => `${s.id} ${s.date} ${s.start}-${s.end}`;
const worker = (id) => seed.workers.find((w) => w.id === id);
const assigned = seed.shifts.filter((s) => s.workerId);

// 1. Rest gaps under 10 h between a worker's consecutive shifts.
console.log(`1. Consecutive shifts with less than ${MIN_REST_H} h between them`);
const restWorkers = new Set();
let restPairs = 0;
for (const w of seed.workers) {
  const mine = assigned.filter((s) => s.workerId === w.id).map((s) => ({ s, ...abs(s) })).sort((a, b) => a.st - b.st);
  for (let i = 1; i < mine.length; i++) {
    const gapH = (mine[i].st - mine[i - 1].en) / 60;
    if (gapH >= MIN_REST_H) continue;
    const kind = gapH < 0 ? 'OVERLAP (WX-215, not a rest case)' : 'short rest';
    if (gapH >= 0) { restPairs++; restWorkers.add(w.id); }
    console.log(`   ${w.name}: ${fmt(mine[i - 1].s)} -> ${fmt(mine[i].s)}  gap ${gapH} h  [${kind}]`);
  }
}
console.log(`   => ${restPairs} short-rest pairs, ${restWorkers.size} of ${seed.workers.length} workers, ${assigned.length} assigned shifts, 1 location, 1 week\n`);

// 2. Design D3 taken literally: 10 h buffer inside today's shiftsOverlap (schedule.js:31-38),
//    which returns false whenever the dates differ.
console.log('2. Design D3 literally (buffer inside today\'s shiftsOverlap)');
const BUF = MIN_REST_H * 60;
const d3 = (a, b) => {
  if (a.date !== b.date) return false;
  return toMin(a.start) < toMin(b.end) + BUF && toMin(b.start) < toMin(a.end) + BUF;
};
let d3Count = 0;
for (let i = 0; i < assigned.length; i++) {
  for (let j = i + 1; j < assigned.length; j++) {
    const a = assigned[i]; const b = assigned[j];
    if (a.workerId === b.workerId && d3(a, b)) { d3Count++; console.log(`   flagged: ${worker(a.workerId).name} ${fmt(a)} + ${fmt(b)}`); }
  }
}
console.log(`   => D3 flags ${d3Count} pair(s); a same-date 09:00-13:00 + 13:00-17:00 pair would also be flagged: ${d3(
  { date: 'x', start: '09:00', end: '13:00' }, { date: 'x', start: '13:00', end: '17:00' })}\n`);

// 3. Open shifts: who can be assigned today, and who is newly blocked by a symmetric 10 h rule.
console.log('3. Open shifts: candidates today vs with a symmetric 10 h rest rule');
for (const s of seed.shifts.filter((x) => !x.workerId)) {
  const t = abs(s);
  const rows = seed.workers
    .filter((w) => w.roles.includes(s.role) && !(w.unavailableDates || []).includes(s.date))
    .map((w) => {
      const mine = assigned.filter((x) => x.workerId === w.id).map((x) => ({ x, ...abs(x) }));
      const overlap = mine.filter((x) => t.st < x.en && x.st < t.en);
      const rest = mine.filter((x) => !overlap.includes(x) && t.st < x.en + BUF && x.st < t.en + BUF);
      const before = rest.filter((x) => x.en <= t.st).map((x) => `${x.x.id} (${(t.st - x.en) / 60} h before)`);
      const after = rest.filter((x) => x.st >= t.en).map((x) => `${x.x.id} (${(x.st - t.en) / 60} h after)`);
      const status = overlap.length ? `overlaps ${overlap.map((x) => x.x.id)} (overlap rule, after WX-215)`
        : rest.length ? `NEWLY BLOCKED: ${[...before, ...after].join(', ')}` : 'ok';
      return `${w.name}: ${status}`;
    });
  console.log(`   ${fmt(s)} ${s.role}\n     - ${rows.join('\n     - ')}`);
}

// 4. Weekly hours vs limit: the warning the REMOVED requirement would drop.
console.log('\n4. Weekly hours vs limit (sum of shift durations)');
for (const w of seed.workers) {
  const h = assigned.filter((s) => s.workerId === w.id).reduce((acc, s) => { const a = abs(s); return acc + (a.en - a.st) / 60; }, 0);
  console.log(`   ${w.name}: ${h} h / limit ${w.maxWeeklyHours} h${h >= w.maxWeeklyHours ? '  <- any extra shift triggers the overtime warning today' : ''}`);
}
