'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const {
  toMinutes,
  shiftDurationHours,
  weeklyHours,
  shiftsOverlap,
  validateAssignment,
  assignShift,
} = require('../src/schedule');

function fixture() {
  return {
    workers: [
      { id: 'a', name: 'Ana', roles: ['barista'], maxWeeklyHours: 16, unavailableDates: ['2026-11-26'] },
      { id: 'b', name: 'Bo', roles: ['baker'], maxWeeklyHours: 40, unavailableDates: [] },
    ],
    shifts: [
      { id: 'x1', date: '2026-11-23', start: '09:00', end: '17:00', role: 'barista', workerId: 'a' },
      { id: 'x2', date: '2026-11-23', start: '13:00', end: '21:00', role: 'barista', workerId: null },
      { id: 'x3', date: '2026-11-24', start: '09:00', end: '17:00', role: 'barista', workerId: null },
      { id: 'x4', date: '2026-11-26', start: '09:00', end: '13:00', role: 'barista', workerId: null },
      { id: 'x5', date: '2026-11-23', start: '22:00', end: '06:00', role: 'baker', workerId: 'b' },
    ],
  };
}

test('toMinutes parses HH:MM', () => {
  assert.equal(toMinutes('00:00'), 0);
  assert.equal(toMinutes('05:30'), 330);
  assert.equal(toMinutes('22:00'), 1320);
});

test('shiftDurationHours handles day and overnight shifts', () => {
  assert.equal(shiftDurationHours({ start: '09:00', end: '17:00' }), 8);
  assert.equal(shiftDurationHours({ start: '22:00', end: '06:00' }), 8);
});

test('weeklyHours sums a worker’s shifts', () => {
  const s = fixture();
  assert.equal(weeklyHours(s, 'a'), 8);
  assert.equal(weeklyHours(s, 'b'), 8);
});

test('daytime overlap is detected', () => {
  const s = fixture();
  assert.equal(shiftsOverlap(s.shifts[0], s.shifts[1]), true);
  assert.equal(shiftsOverlap(s.shifts[0], s.shifts[2]), false);
});

test('overlapping assignment is rejected', () => {
  const r = validateAssignment(fixture(), 'x2', 'a');
  assert.equal(r.ok, false);
  assert.match(r.errors.join(), /Overlaps/);
});

test('role mismatch is rejected', () => {
  const r = validateAssignment(fixture(), 'x3', 'b');
  assert.equal(r.ok, false);
  assert.match(r.errors.join(), /not trained/);
});

test('unavailable date is rejected', () => {
  const r = validateAssignment(fixture(), 'x4', 'a');
  assert.equal(r.ok, false);
  assert.match(r.errors.join(), /unavailable/);
});

test('going over max weekly hours is a warning, not an error', () => {
  const r = validateAssignment(fixture(), 'x3', 'a');
  assert.equal(r.ok, true);
  assert.equal(r.warnings.length, 0); // 8 + 8 = 16, at the limit

  const s = assignShift(fixture(), 'x3', 'a');
  s.shifts.push({ id: 'x6', date: '2026-11-25', start: '09:00', end: '11:00', role: 'barista', workerId: null });
  const r2 = validateAssignment(s, 'x6', 'a');
  assert.equal(r2.ok, true);
  assert.match(r2.warnings.join(), /overtime/);
});

test('assignShift returns a new schedule and does not mutate the input', () => {
  const s = fixture();
  const next = assignShift(s, 'x3', 'a');
  assert.equal(next.shifts.find((x) => x.id === 'x3').workerId, 'a');
  assert.equal(s.shifts.find((x) => x.id === 'x3').workerId, null);
});
