const { app, request, bearer, adminBearer } = require('../setup/helpers');
const { sequelize, User } = require('../../src/models');

describe('User API', () => {
  let adminToken;
  let hostToken;
  let adminId;

  beforeAll(async () => {
    adminToken = await adminBearer();
    hostToken = await bearer('2099-0004');

    const adminUser = await User.findOne({
      where: { school_id: 'TC-ADMIN-0001' },
    });

    if (!adminUser) {
      throw new Error('Admin user was not found in the test database.');
    }

    adminId = adminUser.user_id;
  });

  afterAll(async () => {
    await sequelize.close();
  });

  test('GET /users returns 401 without token', async () => {
    const res = await request(app).get('/api/v1/users');

    expect(res.status).toBe(401);
    expect(res.body.error.code).toBeDefined();
  });

  test('GET /users returns 403 for non-admin', async () => {
    const res = await request(app)
      .get('/api/v1/users')
      .set('Authorization', hostToken);

    expect(res.status).toBe(403);
    expect(res.body.error.code).toBeDefined();
  });

  test('GET /users lists users for admin', async () => {
    const res = await request(app)
      .get('/api/v1/users')
      .set('Authorization', adminToken);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.data.length).toBeGreaterThan(0);
  });

  test('PATCH /users/:id/role returns 400 for invalid role', async () => {
    const res = await request(app)
      .patch(`/api/v1/users/${adminId}/role`)
      .set('Authorization', adminToken)
      .send({ role: 'INVALID' });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });

  test('PATCH /users/:id/role returns 404 for missing user', async () => {
    const res = await request(app)
      .patch('/api/v1/users/999999/role')
      .set('Authorization', adminToken)
      .send({ role: 'PLAYER' });

    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe('USER_NOT_FOUND');
  });

  test('PATCH /users/:id/role returns 409 when admin changes own role', async () => {
    const res = await request(app)
      .patch(`/api/v1/users/${adminId}/role`)
      .set('Authorization', adminToken)
      .send({ role: 'HOST' });

    expect(res.status).toBe(409);
    expect(res.body.error.code).toBe('CANNOT_CHANGE_OWN_ROLE');
  });
});
