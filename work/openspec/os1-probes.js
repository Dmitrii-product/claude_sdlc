'use strict';
// OS1 baseline audit: read-only probes of app/src/schedule.js.
// Each line prints one claim from work/openspec/os1-baseline-audit.md, so the PM can re-run and check them.
// Run from the repo root:  node work/openspec/os1-probes.js
// It only reads app/ and never changes it.

const path = require('node:path');
const fs = require('node:fs');

const root = path.resolve(__dirname, '..', '..');
const S = require(path.join(root, 'app', 'src', 'schedule.js'));
const seed = () => JSON.parse(fs.readFileSync(path.join(root, 'app', 'data', 'seed.json'), 'utf8'));

const W = (id, extra = {}) => ({ id, name: id.toUpperCase(), roles: ['barista'], maxWeeklyHours: 40, unavailableDates: [], ...extra });
const sh = (id, date, start, end, workerId = null, role = 'barista') => ({ id, date, start, end, role, workerId });
const out = (label, what, v) => console.log(`${label.padEnd(4)} ${what.padEnd(62)} → ${JSON.stringify(v)}`);

// Worker "a" holds shift p (Mon 2026-11-23); we try to assign shift q.
const overlap = (pStart, pEnd, qDate, qStart, qEnd) =>
  S.validateAssignment({ workers: [W('a')], shifts: [sh('p', '2026-11-23', pStart, pEnd, 'a'), sh('q', qDate, qStart, qEnd)] }, 'q', 'a');

// Worker "a" (limit `max`) holds shifts of the given lengths on Mon–Fri; we assign a new `len`-hour shift on Sunday.
const limit = (max, held, len) => {
  const hhmm = (h) => String(h).padStart(2, '0') + ':00';
  const shifts = held.map((h, i) => sh('o' + i, `2026-11-2${3 + i}`, '06:00', hhmm(6 + h), 'a'));
  shifts.push(sh('new', '2026-11-29', '06:00', hhmm(6 + len)));
  return S.validateAssignment({ workers: [W('a', { maxWeeklyHours: max })], shifts }, 'new', 'a');
};

// A worker who already holds two 24-hour shifts (48h) is assigned an 8-hour shift: 56h.
const fiftySix = (workerExtra) =>
  S.validateAssignment({
    workers: [W('a', workerExtra)],
    shifts: [sh('o', '2026-11-23', '00:00', '00:00', 'a'), sh('n', '2026-11-24', '00:00', '00:00', 'a'), sh('x', '2026-11-25', '09:00', '17:00')],
  }, 'x', 'a');

console.log('--- shift-assignment ---');
out('P1', 'duration 09:00–17:00 and 22:00–06:00', [S.shiftDurationHours({ start: '09:00', end: '17:00' }), S.shiftDurationHours({ start: '22:00', end: '06:00' })]);
out('P2', 'duration when end == start (09:00–09:00)', S.shiftDurationHours({ start: '09:00', end: '09:00' }));
out('P3', 'weekly hours: 8h day + 8h overnight, same worker', S.weeklyHours({ shifts: [sh('d', '2026-11-23', '09:00', '17:00', 'a'), sh('n', '2026-11-24', '22:00', '06:00', 'a')] }, 'a'));
out('P4', 'weekly hours: three 8h shifts in three different weeks', S.weeklyHours({ shifts: [sh('1', '2026-11-23', '09:00', '17:00', 'a'), sh('2', '2026-11-30', '09:00', '17:00', 'a'), sh('3', '2027-01-04', '09:00', '17:00', 'a')] }, 'a'));
out('P5', 'barista-only worker → baker shift', S.validateAssignment({ workers: [W('a')], shifts: [sh('x', '2026-11-23', '09:00', '17:00', null, 'baker')] }, 'x', 'a').errors);
out('P6', 'unavailable 11-26 → shift on 11-26', S.validateAssignment({ workers: [W('a', { unavailableDates: ['2026-11-26'] })], shifts: [sh('x', '2026-11-26', '09:00', '13:00')] }, 'x', 'a').errors);
out('P7', 'unavailable 11-26 → overnight 11-25 22:00–06:00', S.validateAssignment({ workers: [W('a', { unavailableDates: ['2026-11-26'] })], shifts: [sh('x', '2026-11-25', '22:00', '06:00')] }, 'x', 'a'));
out('P8', 'holds Mon 09–17 → Mon 13–21', overlap('09:00', '17:00', '2026-11-23', '13:00', '21:00').errors);
out('P9', 'holds Mon 09–13 → Mon 13–17 (touching): ok?', overlap('09:00', '13:00', '2026-11-23', '13:00', '17:00').ok);
out('P10', 'holds Mon 22–06 → Mon 23:00–23:30 (same date): ok?', overlap('22:00', '06:00', '2026-11-23', '23:00', '23:30').ok);
out('P11', 'holds Mon 22–06 → Tue 05:30–13:30: ok?', overlap('22:00', '06:00', '2026-11-24', '05:30', '13:30').ok);
out('P24', 'holds Mon 22–06 → Mon 18:00–23:00 (same date): [ok?, report]', [
  overlap('22:00', '06:00', '2026-11-23', '18:00', '23:00').ok,
  S.allConflicts({ shifts: [sh('p', '2026-11-23', '22:00', '06:00', 'a'), sh('q', '2026-11-23', '18:00', '23:00', 'a')] }),
]);
out('P12', 'limit 40, holds 36h → +6h', limit(40, [8, 8, 8, 8, 4], 6));
out('P13', 'limit 40, holds 32h → +8h (exactly 40h): warnings', limit(40, [8, 8, 8, 8], 8).warnings);
out('P14', 'conflict report on app/data/seed.json', S.allConflicts(seed()));
out('P15', 'seed: assign Ben (w4, holds s305 Wed 22–06) to s403 Thu 05–11: ok?', S.validateAssignment(seed(), 's403', 'w4').ok);
out('P16', 'conflict report: same worker, Mon 09–17 and Mon 13–21', S.allConflicts({ shifts: [sh('p', '2026-11-23', '09:00', '17:00', 'a'), sh('q', '2026-11-23', '13:00', '21:00', 'a')] }));

console.log('--- worker-profile ---');
const s = seed();
out('P17', 'seed: Keisha (barista, shift_lead) → s402 barista, s401 shift_lead', ['s402', 's401'].map((id) => [s.shifts.find((x) => x.id === id).role, S.validateAssignment(s, id, 'w1').errors]));
out('P18', 'worker with NO limit set, 48h → +8h = 56h', fiftySix({ maxWeeklyHours: undefined }));
out('P19', 'limit 24, holds 17h → +8h = 25h: warnings', limit(24, [17], 8).warnings);
out('P20', 'limit 80 (above 40), 48h → +8h = 56h', fiftySix({ maxWeeklyHours: 80 }));

console.log('--- behavior the specs do not mention ---');
const before = seed().shifts.find((x) => x.id === 's103').workerId;
const after = S.assignShift(seed(), 's103', 'w4').shifts.find((x) => x.id === 's103').workerId;
out('P21', 'seed: s103 is held by Diego (w2); assign it to Ben (w4)', { before, after });
out('P22', 'unknown shift id', S.validateAssignment(seed(), 'nope', 'w1').errors);
out('P23', 'wrong role + unavailable + overlap at once', S.validateAssignment({ workers: [W('a', { unavailableDates: ['2026-11-23'] })], shifts: [sh('p', '2026-11-23', '09:00', '17:00', 'a'), sh('q', '2026-11-23', '13:00', '21:00', null, 'baker')] }, 'q', 'a').errors);
