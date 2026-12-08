
const questionRepository = require('../repositories/question.repository');
const {
  sequelize,
  QuestionSet,
  GameSession,
} = require('../models');
const {
  notFound,
  forbidden,
  conflict,
} = require('../errors/app-error');

async function findOwnedSet(setId, user, transaction) {
  const options = transaction ? { transaction } : {};
  const questionSet = await QuestionSet.findByPk(setId, options);

  if (!questionSet) {
    throw notFound(
      'QUESTION_SET_NOT_FOUND',
      `No question set has the id ${setId}.`
    );
  }

  if (
    questionSet.host_id !== user.user_id &&
    user.role !== 'ADMIN'
  ) {
    throw forbidden('This question set belongs to another host.');
  }

  return questionSet;
}

async function ensureSetNotUsed(setId, transaction) {
  const count = await GameSession.count({
    where: { question_set_id: setId },
    ...(transaction ? { transaction } : {}),
  });

  if (count > 0) {
    throw conflict(
      'QUESTION_SET_IN_USE',
      'Questions cannot be changed because this question set is already used by a game.'
    );
  }
}

async function list(setId, user) {
  await findOwnedSet(setId, user);

  return questionRepository.findAllBySet(setId);
}

async function create(setId, data, user) {
  return sequelize.transaction(async (transaction) => {
    await findOwnedSet(setId, user, transaction);
    await ensureSetNotUsed(setId, transaction);

    const position = await questionRepository.getNextPosition(
      setId,
      transaction
    );

    const question = await questionRepository.create(
      {
        set_id: setId,
        question_text: data.question_text,
        position,
      },
      transaction
    );

    await questionRepository.createChoices(
      question.question_id,
      data.choices,
      transaction
    );

    return questionRepository.findById(
      question.question_id,
      setId,
      transaction
    );
  });
}

async function update(setId, questionId, changes, user) {
  return sequelize.transaction(async (transaction) => {
    await findOwnedSet(setId, user, transaction);
    await ensureSetNotUsed(setId, transaction);

    const question = await questionRepository.findById(
      questionId,
      setId,
      transaction
    );

    if (!question) {
      throw notFound(
        'QUESTION_NOT_FOUND',
        `No question has the id ${questionId} in this question set.`
      );
    }

    if (changes.question_text !== undefined) {
      await questionRepository.update(
        question,
        { question_text: changes.question_text },
        transaction
      );
    }

    if (changes.choices !== undefined) {
      await questionRepository.removeChoices(
        questionId,
        transaction
      );

      await questionRepository.createChoices(
        questionId,
        changes.choices,
        transaction
      );
    }

    return questionRepository.findById(
      questionId,
      setId,
      transaction
    );
  });
}

async function remove(setId, questionId, user) {
  return sequelize.transaction(async (transaction) => {
    await findOwnedSet(setId, user, transaction);
    await ensureSetNotUsed(setId, transaction);

    const question = await questionRepository.findById(
      questionId,
      setId,
      transaction
    );

    if (!question) {
      throw notFound(
        'QUESTION_NOT_FOUND',
        `No question has the id ${questionId} in this question set.`
      );
    }

    await questionRepository.remove(question, transaction);
  });
}

module.exports = {
  list,
  create,
  update,
  remove,
};
