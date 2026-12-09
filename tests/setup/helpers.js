
require('dotenv').config();

// Small helpers shared by the HTTP tests.
const request = require('supertest');
const app = require('../../src/app');

// Keep your existing demo password.
const DEMO_PASSWORD = 'kyy212121';

// Logs in a seeded account and returns its Authorization header.
async function bearer(schoolId) {
  const res = await request(app)
    .post('/api/v1/auth/login')
    .send({
      school_id: schoolId,
      password: DEMO_PASSWORD
    });

  if (res.status !== 200) {
    throw new Error(`login of ${schoolId} answered ${res.status}`);
  }

  return `Bearer ${res.body.token}`;
}

// Logs in the seeded ADMIN account.
async function adminBearer() {
  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

  if (!ADMIN_PASSWORD) {
    throw new Error('ADMIN_PASSWORD is not configured.');
  }

  const res = await request(app)
    .post('/api/v1/auth/login')
    .send({
      school_id: 'TC-ADMIN-0001',
      password: ADMIN_PASSWORD
    });

  if (res.status !== 200) {
    throw new Error(`ADMIN login answered ${res.status}`);
  }

  return `Bearer ${res.body.token}`;
}

module.exports = { app, request, bearer, adminBearer };
