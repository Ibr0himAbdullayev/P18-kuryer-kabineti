import test from 'node:test';
import assert from 'node:assert/strict';
import { login } from '../src/auth.js';

test('KIRISH QABUL: to‘g‘ri login va parol', () => {
  assert.deepEqual(login('dispetcher', '1234'), { ok: true, user: 'dispetcher' });
});

test('KIRISH RAD: noto‘g‘ri parol', () => {
  const r = login('dispetcher', 'xato');
  assert.equal(r.ok, false);
  assert.match(r.reason, /noto‘g‘ri/);
});
