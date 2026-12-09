const questionSetRepository = require('../repositories/question-set.repository');
const { GameSession } = require('../models');
const {
  notFound,
  forbidden,
  conflict,
} = require('../errors/app-error');

async function findOrFail(id, options) {
  const questionSet = await questionSetRepository.findById(id, options);

  if (!questionSet) {
    throw notFound(
      'QUESTION_SET_NOT_FOUND',
      `No question set has the id ${id}.`
    );
  }

  return questionSet;
}

function isOwner(questionSet, user) {
  return questionSet.host_id === user.user_id || user.role === 'ADMIN';
}

async function ensureSetNotUsed(setId) {
  const count = await GameSession.count({
    where: { question_set_id: setId },
  });

  if (count > 0) {
    throw conflict(
      'QUESTION_SET_IN_USE',
      'This question set cannot be changed because it is already used by a game.'
    );
  }
}

function list(user, options) {
  if (user.role === 'ADMIN') {
    return options === undefined
      ? questionSetRepository.findAll()
      : questionSetRepository.findAll(options);
  }

  return options === undefined
    ? questionSetRepository.findAllByHost(user.user_id)
    : questionSetRepository.findAllByHost(user.user_id, options);
}

async function get(id, user, options = {}) {
  const questionSet = await findOrFail(id, options);

  if (!isOwner(questionSet, user) && !questionSet.is_public) {
    throw forbidden('This question set belongs to another host.');
  }

  return questionSet;
}

function create(data, user) {
  return questionSetRepository.create({
    ...data,
    host_id: user.user_id,
  });
}

async function update(id, changes, user) {
  const questionSet = await findOrFail(id);

  if (!isOwner(questionSet, user)) {
    throw forbidden('This question set belongs to another host.');
  }

  await ensureSetNotUsed(id);

  return questionSetRepository.update(questionSet, changes);
}

async function remove(id, user) {
  const questionSet = await findOrFail(id);

  if (!isOwner(questionSet, user)) {
    throw forbidden('This question set belongs to another host.');
  }

  await ensureSetNotUsed(id);

  await questionSetRepository.remove(questionSet);
}

module.exports = {
  list,
  get,
  create,
  update,
  remove,
};
