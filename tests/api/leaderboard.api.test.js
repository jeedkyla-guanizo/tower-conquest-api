
const { app, request, bearer } = require('../setup/helpers');
const { sequelize, QuestionSet } = require('../../src/models');

describe('Leaderboard API', () => {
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

  test('GET /sessions/:code/leaderboard returns 400 for invalid join code', async () => {
    const res = await request(app)
      .get('/api/v1/sessions/123/leaderboard');

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBeDefined();
  });

  test('GET /sessions/:code/leaderboard returns 404 for missing session', async () => {
    const res = await request(app)
      .get('/api/v1/sessions/999999/leaderboard');

    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe('SESSION_NOT_FOUND');
  });

  test('GET /sessions/:code/leaderboard returns 400 for invalid limit', async () => {
    const res = await request(app)
      .get(`/api/v1/sessions/${sessionCode}/leaderboard?limit=0`);

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBeDefined();
  });

  test('GET /sessions/:code/leaderboard returns leaderboard successfully', async () => {
    const res = await request(app)
      .get(`/api/v1/sessions/${sessionCode}/leaderboard`);

    expect(res.status).toBe(200);
    expect(res.body.data).toBeDefined();
    expect(Array.isArray(res.body.data)).toBe(true);
  });
});
