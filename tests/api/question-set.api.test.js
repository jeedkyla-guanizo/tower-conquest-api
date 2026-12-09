const { app, request, bearer } = require('../setup/helpers');
const { sequelize } = require('../../src/models');

afterAll(() => sequelize.close());

describe('Question Set and Questions API', () => {
  let token;
  let setId;
  let questionId;

  const setData = {
    title: 'HTTP Test Question Set',
    subject: 'Computer Science',
    is_public: false,
  };

  const questionData = {
    question_text: 'What does API stand for?',
    choices: [
      {
        choice_text: 'Application Programming Interface',
        is_correct: true,
      },
      {
        choice_text: 'Advanced Programming Internet',
        is_correct: false,
      },
    ],
  };

  beforeAll(async () => {
    token = await bearer('2099-0004');
  });

  const auth = () => ({
    Authorization: token,
  });

  test('POST /question-sets creates a question set', async () => {
    const res = await request(app)
      .post('/api/v1/question-sets')
      .set(auth())
      .send(setData);

    expect(res.status).toBe(201);
    expect(res.body.title).toBe(setData.title);
    expect(res.body.set_id).toBeDefined();

    setId = res.body.set_id;
  });

  test('POST /question-sets rejects invalid title', async () => {
    const res = await request(app)
      .post('/api/v1/question-sets')
      .set(auth())
      .send({ title: 'AB' });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_FAILED');
  });

  test('GET /question-sets lists question sets', async () => {
    const res = await request(app)
      .get('/api/v1/question-sets')
      .set(auth());

    expect(res.status).toBe(200);
    expect(res.body).toBeDefined();
  });

  test('GET /question-sets/:id gets a question set', async () => {
    const res = await request(app)
      .get(`/api/v1/question-sets/${setId}`)
      .set(auth());

    expect(res.status).toBe(200);
    expect(res.body.set_id).toBe(setId);
  });

  test('GET /question-sets/:id returns 404 for missing set', async () => {
    const res = await request(app)
      .get('/api/v1/question-sets/99999999')
      .set(auth());

    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe('QUESTION_SET_NOT_FOUND');
  });

  test('PATCH /question-sets/:id updates a question set', async () => {
    const res = await request(app)
      .patch(`/api/v1/question-sets/${setId}`)
      .set(auth())
      .send({ title: 'Updated HTTP Test Set' });

    expect(res.status).toBe(200);
    expect(res.body.title).toBe('Updated HTTP Test Set');
  });

  test('PATCH /question-sets/:id rejects an empty update', async () => {
    const res = await request(app)
      .patch(`/api/v1/question-sets/${setId}`)
      .set(auth())
      .send({});

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_FAILED');
  });

  test('POST /question-sets/:id/questions creates a question', async () => {
    const res = await request(app)
      .post(`/api/v1/question-sets/${setId}/questions`)
      .set(auth())
      .send(questionData);

    expect(res.status).toBe(201);
    expect(res.body.question_text).toBe(questionData.question_text);
    expect(res.body.question_id).toBeDefined();

    questionId = res.body.question_id;
  });

  test('GET /question-sets/:id/questions lists questions', async () => {
    const res = await request(app)
      .get(`/api/v1/question-sets/${setId}/questions`)
      .set(auth());

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('PATCH /question-sets/:id/questions/:questionId updates a question', async () => {
    const res = await request(app)
      .patch(`/api/v1/question-sets/${setId}/questions/${questionId}`)
      .set(auth())
      .send({ question_text: 'Updated API question?' });

    expect(res.status).toBe(200);
    expect(res.body.question_text).toBe('Updated API question?');
  });

  test('DELETE /question-sets/:id/questions/:questionId deletes a question', async () => {
    const res = await request(app)
      .delete(`/api/v1/question-sets/${setId}/questions/${questionId}`)
      .set(auth());

    expect(res.status).toBe(204);
  });

  test('DELETE /question-sets/:id deletes a question set', async () => {
    const res = await request(app)
      .delete(`/api/v1/question-sets/${setId}`)
      .set(auth());

    expect(res.status).toBe(204);
  });
});
