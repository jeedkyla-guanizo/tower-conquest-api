
const { app, request, bearer } = require('../setup/helpers');
const {
  sequelize,
  QuestionSet,
  Question,
  Choice,
} = require('../../src/models');

describe('Answer API', () => {
  let hostToken;
  let playerToken;
  let questionId;
  let choiceId;
  let sessionCode;

  beforeAll(async () => {
    hostToken = await bearer('2099-0004');
    playerToken = await bearer('TC00001');

    const questionSet = await QuestionSet.findOne({
      where: {
        host_id: 4,
        title: 'Tower Conquest Demo Set',
      },
    });

    if (!questionSet) {
      throw new Error('Demo Question Set was not found.');
    }

    const question = await Question.findOne({
      where: { set_id: questionSet.set_id },
      order: [['position', 'ASC']],
    });

    if (!question) {
      throw new Error('Demo question was not found.');
    }

    const choice = await Choice.findOne({
      where: { question_id: question.question_id },
    });

    if (!choice) {
      throw new Error('Demo choice was not found.');
    }

    questionId = question.question_id;
    choiceId = choice.choice_id;

    const created = await request(app)
      .post('/api/v1/sessions')
      .set('Authorization', hostToken)
      .send({ question_set_id: questionSet.set_id });

    if (created.status !== 201) {
      throw new Error(`Session setup failed with status ${created.status}`);
    }

    sessionCode = created.body.data.join_code;

    const joined = await request(app)
      .post(`/api/v1/sessions/${sessionCode}/players`)
      .set('Authorization', playerToken)
      .send({ nickname: 'AnswerTester' });

    if (joined.status !== 201 && joined.status !== 200) {
      throw new Error(`Player setup failed with status ${joined.status}`);
    }

    const started = await request(app)
      .patch(`/api/v1/sessions/${sessionCode}`)
      .set('Authorization', hostToken)
      .send({ status: 'RUNNING' });

    if (started.status !== 200) {
      throw new Error(`Session start failed with status ${started.status}`);
    }
  });

  afterAll(async () => {
    await sequelize.close();
  });

  test('POST /sessions/:code/answers returns 401 without token', async () => {
    const res = await request(app)
      .post(`/api/v1/sessions/${sessionCode}/answers`)
      .send({ question_id: questionId, choice_id: choiceId });

    expect(res.status).toBe(401);
    expect(res.body.error.code).toBeDefined();
  });

  test('POST /sessions/:code/answers returns 400 for invalid join code', async () => {
    const res = await request(app)
      .post('/api/v1/sessions/123/answers')
      .set('Authorization', playerToken)
      .send({ question_id: questionId, choice_id: choiceId });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBeDefined();
  });

  test('POST /sessions/:code/answers returns 404 for missing session', async () => {
    const res = await request(app)
      .post('/api/v1/sessions/999999/answers')
      .set('Authorization', playerToken)
      .send({ question_id: questionId, choice_id: choiceId });

    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe('SESSION_NOT_FOUND');
  });

  test('POST /sessions/:code/answers returns 400 for invalid answer body', async () => {
    const res = await request(app)
      .post(`/api/v1/sessions/${sessionCode}/answers`)
      .set('Authorization', playerToken)
      .send({ question_id: questionId });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBeDefined();
  });

  test('POST /sessions/:code/answers returns 403 when user is not seated', async () => {
    const res = await request(app)
      .post(`/api/v1/sessions/${sessionCode}/answers`)
      .set('Authorization', hostToken)
      .send({ question_id: questionId, choice_id: choiceId });

    expect(res.status).toBe(403);
    expect(res.body.error.code).toBeDefined();
  });

  test('POST /sessions/:code/answers submits an answer successfully', async () => {
    const res = await request(app)
      .post(`/api/v1/sessions/${sessionCode}/answers`)
      .set('Authorization', playerToken)
      .send({ question_id: questionId, choice_id: choiceId });

    expect(res.status).toBe(201);
    expect(res.body.data).toBeDefined();
  });

  test('POST /sessions/:code/answers returns 409 for duplicate answer', async () => {
    const res = await request(app)
      .post(`/api/v1/sessions/${sessionCode}/answers`)
      .set('Authorization', playerToken)
      .send({ question_id: questionId, choice_id: choiceId });

    expect(res.status).toBe(409);
    expect(res.body.error.code).toBeDefined();
  });
});
