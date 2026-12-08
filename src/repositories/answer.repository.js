const { Answer, Player, Question } = require('../models');

function findByPlayerAndQuestion(playerId, questionId, transaction) {
  return Answer.findOne({
    where: {
      player_id: playerId,
      question_id: questionId
    },
    transaction
  });
}

function create(data, transaction) {
  return Answer.create(data, { transaction });
}

function addPoints(playerId, points, transaction) {
  return Player.increment('score', {
    by: points,
    where: {
      player_id: playerId
    },
    transaction
  });
}

function countByPlayerAndSet(playerId, setId, transaction) {
  return Answer.count({
    where: {
      player_id: playerId
    },
    include: [
      {
        model: Question,
        as: 'question',
        attributes: [],
        where: {
          set_id: setId
        },
        required: true
      }
    ],
    transaction
  });
}

function countQuestionsInSet(setId, transaction) {
  return Question.count({
    where: {
      set_id: setId
    },
    transaction
  });
}

function markCompleted(playerId, transaction) {
  return Player.update(
    { completed: true },
    {
      where: { player_id: playerId },
      transaction
    }
  );
}

module.exports = {
  findByPlayerAndQuestion,
  create,
  addPoints,
  countByPlayerAndSet,
  countQuestionsInSet,
  markCompleted
};
