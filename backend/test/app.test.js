import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import mongoose from 'mongoose';
import request from 'supertest';
import { app } from '../src/app.js';
import { portfolioDatabaseName } from '../src/config/database.js';

before(() => mongoose.disconnect());
after(() => mongoose.disconnect());

test('database target is the portfolio database, not the separate test database', () => {
  assert.equal(portfolioDatabaseName, 'Portfolio');
});

test('health endpoint reports unavailable database without leaking connection details', async () => {
  const response = await request(app).get('/api/v1/health');

  assert.equal(response.status, 503);
  assert.equal(response.body.success, false);
  assert.equal(response.body.data.status, 'database-unavailable');
  assert.equal(JSON.stringify(response.body).includes('mongodb'), false);
});

test('unknown endpoints return the documented error envelope', async () => {
  const response = await request(app).get('/api/v1/does-not-exist');

  assert.equal(response.status, 404);
  assert.equal(response.body.success, false);
  assert.equal(response.body.error.code, 'NOT_FOUND');
});

test('invalid project pagination is rejected with a validation error', async () => {
  const response = await request(app).get('/api/v1/projects?page=0');

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
  assert.equal(response.body.error.code, 'VALIDATION_ERROR');
});

test('contact submissions with a filled honeypot are accepted without being stored', async () => {
  const response = await request(app).post('/api/v1/contact').send({
    name: 'Automated sender',
    email: 'bot@example.com',
    subject: '',
    message: 'Spam',
    website: 'filled by a bot',
  });

  assert.equal(response.status, 202);
  assert.deepEqual(response.body.data, { accepted: true });
});

test('contact input is validated before any database write', async () => {
  const response = await request(app).post('/api/v1/contact').send({
    name: '',
    email: 'not-an-email',
    message: '',
  });

  assert.equal(response.status, 400);
  assert.equal(response.body.error.code, 'VALIDATION_ERROR');
});

test('local loopback frontend origin is accepted by CORS', async () => {
  const response = await request(app)
    .get('/api/v1/health')
    .set('Origin', 'http://127.0.0.1:5173');

  assert.equal(response.headers['access-control-allow-origin'], 'http://127.0.0.1:5173');
});
