// Run while the server is running: npm test
import test from 'node:test';
import assert from 'node:assert/strict';

const API = 'http://localhost:5000/api/donations';
const send = (url, method, body) =>
  fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

test('rejects empty donation', async () => {
  assert.equal((await send(API, 'POST', {})).status, 400);
});

test('create, claim once, reject second claim, delete', async () => {
  const res = await send(API, 'POST', {
    food: 'Test rice', servings: 5, location: 'Test hall', contact: '9999999999',
    expiresAt: new Date(Date.now() + 3600000),
  });
  assert.equal(res.status, 201);
  const url = `${API}/${(await res.json())._id}`;
  assert.equal((await send(`${url}/claim`, 'PATCH', { claimedBy: 'A' })).status, 200);
  assert.equal((await send(`${url}/claim`, 'PATCH', { claimedBy: 'B' })).status, 409);
  assert.equal((await fetch(url, { method: 'DELETE' })).status, 204);
});

test('rejects invalid id', async () => {
  assert.equal((await fetch(`${API}/abc`, { method: 'DELETE' })).status, 400);
});
