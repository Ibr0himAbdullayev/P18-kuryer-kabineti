import test from 'node:test';
import assert from 'node:assert/strict';
import { reschedule } from '../src/rules.js';

const now = new Date('2026-12-10T12:00');
const order = { id: 'A-1024', status: 'failed', time: '2026-12-10T10:00', history: [] };

test('QABUL: kelgusidagi vaqt saqlanadi', () => {
  const r = reschedule(order, '2026-12-11T10:00', now);
  assert.equal(r.ok, true);
  assert.equal(r.order.status, 'rescheduled');
  assert.equal(r.order.history[0].from, order.time);
});

test('RAD: o‘tgan vaqt saqlanmaydi', () => {
  const r = reschedule(order, '2026-12-10T11:00', now);
  assert.equal(r.ok, false);
  assert.equal(r.order.time, order.time);
});
