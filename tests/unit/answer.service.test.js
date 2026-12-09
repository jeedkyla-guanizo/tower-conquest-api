jest.mock('../../src/repositories/session.repository', () => ({
  findByCode: jest.fn(),
}));

jest.mock('../../src/repositories/player.repository', () => ({
  findBySessionAndUser: jest.fn(),
}));

jest.mock('../../src/repositories/question.repository', () => ({
  findById: jest.fn(),
}));

jest.mock('../../src/repositories/answer.repository', () => ({
  findByPlayerAndQuestion: jest.fn(),
  create: jest.fn(),
  addPoints: jest.fn(),
  countByPlayerAndSet: jest.fn(),
  countQuestionsInSet: jest.fn(),
  markCompleted: jest.fn(),
}));

const sessionRepository = require('../../src/repositories/session.repository');
const playerRepository = require('../../src/repositories/player.repository');
const answerRepository = require('../../src/repositories/answer.repository');

const { submit, pointsFor } = require('../../src/services/answer.service');

describe('pointsFor', () => {
  const question = {};

  test('awards full points at 0 ms', () => {
    expect(pointsFor(question, true, 0)).toBe(1000);
  });

  test('awards 500 points at the time limit', () => {
    expect(pointsFor(question, true, 20000)).toBe(500);
  });

  test('awards 750 points halfway through the time limit', () => {
    expect(pointsFor(question, true, 10000)).toBe(750);
  });

  test('awards 0 points for a wrong answer', () => {
    expect(pointsFor(question, false, 0)).toBe(0);
  });

  test('awards 0 points when 1 ms late', () => {
    expect(pointsFor(question, true, 20001)).toBe(0);
  });
});

describe('submit', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('refuses an answer from a player who has not joined the session', async () => {
    sessionRepository.findByCode.mockResolvedValue({
      session_id: 1,
      status: 'RUNNING',
      question_set_id: 1,
      current_position: 1,
      question_started_at: new Date(),
    });

    playerRepository.findBySessionAndUser.mockResolvedValue(null);

    const record = answerRepository.create;

    await expect(
      submit('TEST123', { user_id: 10 }, 1, 1)
    ).rejects.toThrow('You must join this session before answering.');

    expect(record).not.toHaveBeenCalled();
  });
});
