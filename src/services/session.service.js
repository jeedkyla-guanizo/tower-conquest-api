
const questionSetRepository = require('../repositories/question-set.repository');
const sessionRepository = require('../repositories/session.repository');
const questionRepository = require('../repositories/question.repository');

const {
  conflict,
  forbidden,
  notFound
} = require('../errors/app-error');

function generateJoinCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

async function create(user, questionSetId) {
  const questionSet = await questionSetRepository.findById(questionSetId);

  if (!questionSet) {
    throw notFound('QUESTION_SET_NOT_FOUND', 'Question Set not found.');
  }

  if (user.role !== 'ADMIN' && questionSet.host_id !== user.user_id) {
    throw forbidden('You can only use your own Question Set.');
  }

  let joinCode;
  let existingSession;

  do {
    joinCode = generateJoinCode();
    existingSession = await sessionRepository.findByCode(joinCode);
  } while (existingSession);

  return sessionRepository.create({
    host_id: user.user_id,
    question_set_id: questionSet.set_id,
    join_code: joinCode,
    status: 'LOBBY',
    current_wave: 1,
    current_position: null,
    question_started_at: null,
    tower_health: 100
  });
}

async function get(code) {
  const session = await sessionRepository.findByCode(code);

  if (!session) {
    throw notFound('SESSION_NOT_FOUND', 'Session not found.');
  }

  return session;
}

async function getCurrentQuestion(code) {
  const session = await get(code);

  if (session.status !== 'RUNNING') {
    throw conflict(
      'SESSION_NOT_RUNNING',
      'The current question is only available while the session is running.'
    );
  }

  if (!session.current_position) {
    throw conflict(
      'QUESTION_NOT_STARTED',
      'The session has not started a question yet.'
    );
  }

  const question = await questionRepository.findBySetAndPosition(
    session.question_set_id,
    session.current_position
  );

  if (!question) {
    throw notFound(
      'QUESTION_NOT_FOUND',
      'Current question not found.'
    );
  }

  return question;
}

async function updateStatus(code, status, user) {
  const session = await get(code);

  if (session.host_id !== user.user_id && user.role !== 'ADMIN') {
    throw forbidden('Only the host can update this session.');
  }

  const allowedStatuses = {
    LOBBY: ['RUNNING', 'CLOSED'],
    RUNNING: ['CLOSED'],
    CLOSED: []
  };

  if (!allowedStatuses[session.status]?.includes(status)) {
    throw conflict(
      'INVALID_STATUS_CHANGE',
      'This status change is not allowed.'
    );
  }

  const changes = { status };

  if (status === 'RUNNING') {
    changes.current_position = 1;
    changes.question_started_at = new Date();
  }

  if (status === 'CLOSED') {
    changes.ended_at = new Date();
  }

  return sessionRepository.update(session, changes);
}

async function updateCurrentPosition(code, nextPosition, user) {
  const session = await get(code);

  if (session.host_id !== user.user_id && user.role !== 'ADMIN') {
    throw forbidden('Only the host can update this session.');
  }

  if (session.status !== 'RUNNING') {
    throw conflict(
      'SESSION_NOT_RUNNING',
      'Questions can only advance while the session is running.'
    );
  }

  const questions = await questionRepository.findAllBySet(
    session.question_set_id
  );

  const lastPosition = Math.max(
    0,
    ...questions.map(question => Number(question.position))
  );

  const expectedPosition = (session.current_position || 0) + 1;

  if (expectedPosition > lastPosition) {
    throw conflict(
      'NO_MORE_QUESTIONS',
      'There are no more questions in this session.'
    );
  }

  if (nextPosition !== expectedPosition) {
    throw conflict(
      'NOT_NEXT_QUESTION',
      'Only the next question can be selected.'
    );
  }

  return sessionRepository.update(session, {
    current_position: nextPosition,
    question_started_at: new Date()
  });
}

module.exports = {
  create,
  get,
  getCurrentQuestion,
  updateStatus,
  updateCurrentPosition
};
