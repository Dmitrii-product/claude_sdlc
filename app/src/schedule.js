'use strict';

// Scheduling rules for ShiftNest (mini). Pure functions, no I/O.
//
// Data shapes (see data/seed.json):
//   worker = { id, name, roles: [string], maxWeeklyHours: number, unavailableDates: ['YYYY-MM-DD'] }
//   shift  = { id, date: 'YYYY-MM-DD', start: 'HH:MM', end: 'HH:MM', role, workerId | null }
//   A shift whose end is earlier than (or equal to) its start runs past midnight into the next day.

const MINUTES_PER_DAY = 24 * 60;

function toMinutes(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function shiftDurationHours(shift) {
  const start = toMinutes(shift.start);
  let end = toMinutes(shift.end);
  if (end <= start) end += MINUTES_PER_DAY; // overnight shift
  return (end - start) / 60;
}

function weeklyHours(schedule, workerId) {
  return schedule.shifts
    .filter((s) => s.workerId === workerId)
    .reduce((sum, s) => sum + shiftDurationHours(s), 0);
}

// Returns true if two shifts overlap in time.
function shiftsOverlap(a, b) {
  if (a.date !== b.date) return false;
  const aStart = toMinutes(a.start);
  const aEnd = toMinutes(a.end);
  const bStart = toMinutes(b.start);
  const bEnd = toMinutes(b.end);
  return aStart < bEnd && bStart < aEnd;
}

// Shifts already assigned to `workerId` that overlap `shift` (excluding the shift itself).
function findConflicts(schedule, workerId, shift) {
  return schedule.shifts.filter(
    (s) => s.workerId === workerId && s.id !== shift.id && shiftsOverlap(s, shift)
  );
}

// Checks whether `workerId` can be assigned to shift `shiftId`.
// errors block the assignment; warnings are shown to the manager but allowed.
function validateAssignment(schedule, shiftId, workerId) {
  const errors = [];
  const warnings = [];
  const shift = schedule.shifts.find((s) => s.id === shiftId);
  const worker = schedule.workers.find((w) => w.id === workerId);

  if (!shift) errors.push(`Unknown shift ${shiftId}`);
  if (!worker) errors.push(`Unknown worker ${workerId}`);
  if (errors.length) return { ok: false, errors, warnings };

  if (!worker.roles.includes(shift.role)) {
    errors.push(`${worker.name} is not trained for role "${shift.role}"`);
  }
  if ((worker.unavailableDates || []).includes(shift.date)) {
    errors.push(`${worker.name} is unavailable on ${shift.date}`);
  }
  for (const c of findConflicts(schedule, workerId, shift)) {
    errors.push(`Overlaps ${worker.name}'s shift ${c.id} (${c.date} ${c.start}-${c.end})`);
  }

  const alreadyCounted = shift.workerId === workerId ? shiftDurationHours(shift) : 0;
  const projected = weeklyHours(schedule, workerId) - alreadyCounted + shiftDurationHours(shift);
  if (projected > worker.maxWeeklyHours) {
    warnings.push(
      `${worker.name} would be at ${projected}h this week (limit ${worker.maxWeeklyHours}h) — overtime`
    );
  }

  return { ok: errors.length === 0, errors, warnings };
}

// Returns a NEW schedule with the shift assigned, or throws with the validation errors.
function assignShift(schedule, shiftId, workerId) {
  const result = validateAssignment(schedule, shiftId, workerId);
  if (!result.ok) {
    const err = new Error(result.errors.join('; '));
    err.validation = result;
    throw err;
  }
  return {
    ...schedule,
    shifts: schedule.shifts.map((s) => (s.id === shiftId ? { ...s, workerId } : s)),
  };
}

// Every pair of overlapping shifts held by the same worker, across the whole schedule.
function allConflicts(schedule) {
  const out = [];
  const assigned = schedule.shifts.filter((s) => s.workerId);
  for (let i = 0; i < assigned.length; i++) {
    for (let j = i + 1; j < assigned.length; j++) {
      const a = assigned[i];
      const b = assigned[j];
      if (a.workerId === b.workerId && shiftsOverlap(a, b)) out.push([a.id, b.id]);
    }
  }
  return out;
}

module.exports = {
  toMinutes,
  shiftDurationHours,
  weeklyHours,
  shiftsOverlap,
  findConflicts,
  validateAssignment,
  assignShift,
  allConflicts,
};
