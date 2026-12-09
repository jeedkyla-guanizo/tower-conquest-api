const { app, request } = require('../setup/helpers');
const { sequelize } = require('../../src/models');

afterAll(() => sequelize.close());

const uniqueId = Date.now();

const account = {
  username: `testuser${uniqueId}`,
  school_id: `TC${uniqueId}`,
  full_name: 'Tower Conquest Test User',
  email: `tc${uniqueId}@example.com`,
  password: 'TestPass123',
};

let authToken;

describe('Auth API', () => {
  test('POST /auth/register creates a new account', async () => {
    const res = await request(app)
      .post('/api/v1/auth/register')
      .send(account);

    expect(res.status).toBe(201);
    expect(res.body.user).toBeDefined();
    expect(res.body.user.school_id).toBe(account.school_id);
    expect(res.body.user.password_hash).toBeUndefined();
  });

  test('POST /auth/register rejects invalid registration data', async () => {
    const res = await request(app)
      .post('/api/v1/auth/register')
      .send({
        school_id: '!',
        full_name: '',
        email: 'invalid-email',
        password: '123',
      });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });

  test('POST /auth/register rejects a duplicate school ID', async () => {
    const res = await request(app)
      .post('/api/v1/auth/register')
      .send(account);

    expect(res.status).toBe(409);
    expect(res.body.error.code).toBe('SCHOOL_ID_EXISTS');
  });

  test('POST /auth/login rejects incorrect credentials', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({
        school_id: account.school_id,
        password: 'WrongPass123',
      });

    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe('INVALID_CREDENTIALS');
  });

  test('POST /auth/login successfully logs in a registered account', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({
        school_id: account.school_id,
        password: account.password,
      });

    expect(res.status).toBe(200);
    expect(res.body.token).toEqual(expect.any(String));
    expect(res.body.token_type).toBe('Bearer');
    expect(res.body.user.school_id).toBe(account.school_id);

    authToken = res.body.token;
  });

  test('GET /auth/me returns the authenticated account', async () => {
    const res = await request(app)
      .get('/api/v1/auth/me')
      .set('Authorization', `Bearer ${authToken}`);

    expect(res.status).toBe(200);
    expect(res.body.user.school_id).toBe(account.school_id);
    expect(res.body.user.password_hash).toBeUndefined();
  });

  test('GET /auth/me rejects a request without a token', async () => {
    const res = await request(app)
      .get('/api/v1/auth/me');

    expect(res.status).toBe(401);
    expect(res.body.error.code).toBeDefined();
  });
});
