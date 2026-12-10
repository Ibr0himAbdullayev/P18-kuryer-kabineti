import { reschedule } from './rules.js';

const hour = 3600_000;
const now = new Date();
const order = { id: 'A-1024', status: 'failed', time: new Date(now - hour).toISOString(), history: [] };

for (const [name, shift] of [['QABUL', 24], ['RAD', -2]]) {
  const newTime = new Date(now.getTime() + shift * hour).toISOString();
  const r = reschedule(order, newTime, now);
  console.log(`${name}: yangi vaqt ${newTime} -> ${r.ok ? 'saqlandi' : 'rad etildi. ' + r.reason}`);
}
