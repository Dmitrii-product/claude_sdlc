'use strict';

// Minimal HTTP server (Node stdlib only). State is in memory and resets on restart.
//   GET  /                         -> the weekly schedule page
//   GET  /api/schedule             -> schedule + computed hours and conflicts
//   POST /api/shifts/:id/assign    -> body { "workerId": "w1" }; validates and assigns

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { weeklyHours, validateAssignment, assignShift, allConflicts } = require('./schedule');

const PORT = Number(process.env.PORT) || 3000;
let schedule = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'seed.json'), 'utf8'));

function view() {
  return {
    ...schedule,
    hours: Object.fromEntries(schedule.workers.map((w) => [w.id, weeklyHours(schedule, w.id)])),
    conflicts: allConflicts(schedule),
  };
}

function send(res, status, body, type = 'application/json') {
  res.writeHead(status, { 'Content-Type': type });
  res.end(type === 'application/json' ? JSON.stringify(body, null, 2) : body);
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (c) => (data += c));
    req.on('end', () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch (e) {
        reject(e);
      }
    });
  });
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === 'GET' && (req.url === '/' || req.url === '/index.html')) {
      return send(res, 200, fs.readFileSync(path.join(__dirname, '..', 'public', 'index.html')), 'text/html');
    }
    if (req.method === 'GET' && req.url === '/api/schedule') {
      return send(res, 200, view());
    }
    const m = req.url.match(/^\/api\/shifts\/([\w-]+)\/assign$/);
    if (req.method === 'POST' && m) {
      const { workerId } = await readJson(req);
      const check = validateAssignment(schedule, m[1], workerId);
      if (!check.ok) return send(res, 422, check);
      schedule = assignShift(schedule, m[1], workerId);
      return send(res, 200, { ...check, schedule: view() });
    }
    send(res, 404, { error: 'Not found' });
  } catch (e) {
    send(res, 500, { error: e.message });
  }
});

if (require.main === module) {
  server.listen(PORT, () => console.log(`ShiftNest mini running at http://localhost:${PORT}`));
}

module.exports = { server };
