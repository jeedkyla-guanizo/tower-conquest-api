

const { app, request, bearer } = require('../setup/helpers');
const { sequelize, QuestionSet } = require('../../src/models');

describe('Session API', () => {
  let hostToken;
  let questionSetId;
  let sessionCode;

  beforeAll(async () => {
    hostToken = await bearer('2099-0004');

    const questionSet = await QuestionSet.findOne({
      where: {
        host_id: 4,
        title: 'Tower Conquest Demo Set',
      },
    });

    if (!questionSet) {
      throw new Error('Demo Question Set was not found.');
    }

    questionSetId = questionSet.set_id;

    const created = await request(app)
      .post('/api/v1/sessions')
      .set('Authorization', hostToken)
      .send({ question_set_id: questionSetId });

    if (created.status !== 201) {
      throw new Error(`Session setup failed with status ${created.status}`);
    }

    sessionCode = created.body.data.join_code;
  });

  afterAll(async () => {
    await sequelize.close();
  });

  test('POST /sessions returns 403 for player', async () => {
    const playerToken = await bearer('TC00001');

    const res = await request(app)
      .post('/api/v1/sessions')
      .set('Authorization', playerToken)
      .send({ question_set_id: questionSetId });

    expect(res.status).toBe(403);
    expect(res.body.error.code).toBeDefined();
  });

  test('POST /sessions returns 401 without token', async () => {
    const res = await request(app)
      .post('/api/v1/sessions')
      .send({ question_set_id: questionSetId });

    expect(res.status).toBe(401);
    expect(res.body.error.code).toBeDefined();
  });

  test('POST /sessions returns 400 for invalid question set ID', async () => {
    const res = await request(app)
      .post('/api/v1/sessions')
      .set('Authorization', hostToken)
      .send({ question_set_id: 0 });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('INVALID_QUESTION_SET_ID');
  });

  test('POST /sessions creates a session', async () => {
    const res = await request(app)
      .post('/api/v1/sessions')
      .set('Authorization', hostToken)
      .send({ question_set_id: questionSetId });

    expect(res.status).toBe(201);
    expect(res.body.data).toBeDefined();
    expect(res.body.data.join_code).toMatch(/^\d{6}$/);
    expect(res.body.data.status).toBe('LOBBY');
  });

  test('GET /sessions/:code returns 400 for invalid join code', async () => {
    const res = await request(app)
      .get('/api/v1/sessions/123');

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('INVALID_JOIN_CODE');
  });

  test('GET /sessions/:code returns 404 for missing session', async () => {
    const res = await request(app)
      .get('/api/v1/sessions/999999');

    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe('SESSION_NOT_FOUND');
  });

  test('GET /sessions/:code returns session details', async () => {
    const res = await request(app)
      .get(`/api/v1/sessions/${sessionCode}`);

    expect(res.status).toBe(200);
    expect(res.body.data.join_code).toBe(sessionCode);
    expect(res.body.data.status).toBe('LOBBY');
  });

  test('GET /sessions/:code/question returns 409 while session is in lobby', async () => {
    const res = await request(app)
      .get(`/api/v1/sessions/${sessionCode}/question`);

    expect(res.status).toBe(409);
    expect(res.body.error.code).toBe('SESSION_NOT_RUNNING');
  });

  test('PATCH /sessions/:code returns 400 when update body is empty', async () => {
    const res = await request(app)
      .patch(`/api/v1/sessions/${sessionCode}`)
      .set('Authorization', hostToken)
      .send({});

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('INVALID_SESSION_UPDATE');
  });

  test('PATCH /sessions/:code returns 400 for invalid current position', async () => {
    const res = await request(app)
      .patch(`/api/v1/sessions/${sessionCode}`)
      .set('Authorization', hostToken)
      .send({ current_position: 0 });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('INVALID_CURRENT_POSITION');
  });

  test('PATCH /sessions/:code returns 409 for invalid status', async () => {
    const res = await request(app)
      .patch(`/api/v1/sessions/${sessionCode}`)
      .set('Authorization', hostToken)
      .send({ status: 'INVALID' });

    expect(res.status).toBe(409);
    expect(res.body.error.code).toBe('INVALID_STATUS');
  });

  test('PATCH /sessions/:code returns 401 without token', async () => {
    const res = await request(app)
      .patch(`/api/v1/sessions/${sessionCode}`)
      .send({ status: 'CLOSED' });

    expect(res.status).toBe(401);
    expect(res.body.error.code).toBeDefined();
  });

  test('PATCH /sessions/:code closes the session', async () => {
    const res = await request(app)
      .patch(`/api/v1/sessions/${sessionCode}`)
      .set('Authorization', hostToken)
      .send({ status: 'CLOSED' });

    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe('CLOSED');
  });
});
