const { sequelize } = require('../models');

const sessionRepository = require('../repositories/session.repository');
const playerRepository = require('../repositories/player.repository');
const questionRepository = require('../repositories/question.repository');
const answerRepository = require('../repositories/answer.repository');

const {
  badRequest,
  conflict,
  forbidden,
  notFound
} = require('../errors/app-error');

const BASE_POINTS = 1000;
const TIME_LIMIT_MS = 20_000;

function pointsFor(question, isCorrect, elapsedMs) {
  if (!isCorrect || elapsedMs > TIME_LIMIT_MS) {
    return 0;
  }

  return Math.round(
    BASE_POINTS * (1 - elapsedMs / (2 * TIME_LIMIT_MS))
  );
}

async function submit(code, user, questionId, choiceId) {
  const session = await sessionRepository.findByCode(code);

  if (!session) {
    throw notFound('SESSION_NOT_FOUND', 'Session not found.');
  }

  if (session.status !== 'RUNNING') {
    throw conflict(
      'SESSION_NOT_RUNNING',
      'The session is not running.'
    );
  }

  const player = await playerRepository.findBySessionAndUser(
    session.session_id,
    user.user_id
  );

  if (!player) {
    throw forbidden('You must join this session before answering.');
  }

  const question = await questionRepository.findById(
    questionId,
    session.question_set_id
  );

  if (
    !question ||
    Number(question.position) !== Number(session.current_position)
  ) {
    throw conflict(
      'NOT_CURRENT_QUESTION',
      'You can only answer the current question.'
    );
  }

  if (!session.question_started_at) {
    throw conflict(
      'QUESTION_NOT_STARTED',
      'The current question has not started.'
    );
  }

  const selectedChoice = question.choices.find(
    choice => Number(choice.choice_id) === Number(choiceId)
  );

  if (!selectedChoice) {
    throw badRequest(
      'CHOICE_NOT_IN_QUESTION',
      'The selected choice does not belong to this question.'
    );
  }

  const elapsedMs = Math.max(
    0,
    Date.now() - new Date(session.question_started_at).getTime()
  );

  if (!Number.isFinite(elapsedMs)) {
    throw conflict(
      'INVALID_QUESTION_START_TIME',
      'The question start time is invalid.'
    );
  }

  const isCorrect = Boolean(selectedChoice.is_correct);

  const points = pointsFor(
    question,
    isCorrect,
    elapsedMs
  );

  return sequelize.transaction(async transaction => {
    const existingAnswer =
      await answerRepository.findByPlayerAndQuestion(
        player.player_id,
        question.question_id,
        transaction
      );

    if (existingAnswer) {
      throw conflict(
        'QUESTION_ALREADY_ANSWERED',
        'You have already answered this question.'
      );
    }

    const answer = await answerRepository.create(
      {
        player_id: player.player_id,
        question_id: question.question_id,
        choice_id: selectedChoice.choice_id,
        is_correct: isCorrect,
        points,
        elapsed_ms: elapsedMs
      },
      transaction
    );

    if (points > 0) {
      await answerRepository.addPoints(
        player.player_id,
        points,
        transaction
      );
    }

    // Check whether the player has answered every question.
    const answersCount = await answerRepository.countByPlayerAndSet(
      player.player_id,
      session.question_set_id,
      transaction
    );

    const totalQuestions = await answerRepository.countQuestionsInSet(
      session.question_set_id,
      transaction
    );

    const completed =
      totalQuestions > 0 && answersCount === totalQuestions;

    if (completed) {
      await answerRepository.markCompleted(
        player.player_id,
        transaction
      );
    }

    return {
      answer_id: answer.answer_id,
      question_id: question.question_id,
      choice_id: selectedChoice.choice_id,
      is_correct: isCorrect,
      points,
      elapsed_ms: elapsedMs,
      completed
    };
  });
}

module.exports = {
  submit,
  pointsFor
};
