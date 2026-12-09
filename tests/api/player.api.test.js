
const { app, request, bearer } = require('../setup/helpers');
const { sequelize } = require('../../src/models');

describe('Player API', () => {
  let hostToken;

  beforeAll(async () => {
    hostToken = await bearer('2099-0004');
  });

  afterAll(async () => {
    await sequelize.close();
  });

  test('POST /sessions/:code/players returns 401 without token', async () => {
    const res = await request(app)
      .post('/api/v1/sessions/276800/players')
      .send({ nickname: 'TestPlayer' });

    expect(res.status).toBe(401);
    expect(res.body.error.code).toBeDefined();
  });

  test('POST /sessions/:code/players returns 400 for invalid join code', async () => {
    const res = await request(app)
      .post('/api/v1/sessions/123/players')
      .set('Authorization', hostToken)
      .send({ nickname: 'TestPlayer' });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('INVALID_JOIN_CODE');
  });

  test('POST /sessions/:code/players returns 400 for invalid nickname', async () => {
    const res = await request(app)
      .post('/api/v1/sessions/276800/players')
      .set('Authorization', hostToken)
      .send({ nickname: 'A' });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('INVALID_NICKNAME');
  });

  test('POST /sessions/:code/players returns 404 for missing session', async () => {
    const res = await request(app)
      .post('/api/v1/sessions/999999/players')
      .set('Authorization', hostToken)
      .send({ nickname: 'TestPlayer' });

    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe('SESSION_NOT_FOUND');
  });

  test('POST /sessions/:code/players allows a user to join', async () => {
    const res = await request(app)
      .post('/api/v1/sessions/276800/players')
      .set('Authorization', hostToken)
      .send({ nickname: 'TowerHost' });

    expect(res.status).toBe(201);
    expect(res.body.data).toBeDefined();
    expect(res.body.data.nickname).toBe('TowerHost');
  });

  test('POST /sessions/:code/players returns existing player on duplicate join', async () => {
    const res = await request(app)
      .post('/api/v1/sessions/276800/players')
      .set('Authorization', hostToken)
      .send({ nickname: 'TowerHost' });

    expect(res.status).toBe(200);
    expect(res.body.data).toBeDefined();
  });

  test('GET /sessions/:code/players returns 400 for invalid join code', async () => {
    const res = await request(app)
      .get('/api/v1/sessions/123/players');

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('INVALID_JOIN_CODE');
  });

  test('GET /sessions/:code/players returns 404 for missing session', async () => {
    const res = await request(app)
      .get('/api/v1/sessions/999999/players');

    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe('SESSION_NOT_FOUND');
  });

  test('GET /sessions/:code/players lists players', async () => {
    const res = await request(app)
      .get('/api/v1/sessions/276800/players');

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.data.length).toBeGreaterThan(0);
  });
});
