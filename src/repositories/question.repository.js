const { Question, Choice } = require('../models');

function findAllBySet(setId, transaction) {
  return Question.findAll({
    where: { set_id: setId },
    include: [
      {
        model: Choice,
        as: 'choices',
      },
    ],
    order: [
      ['position', 'ASC'],
      [{ model: Choice, as: 'choices' }, 'position', 'ASC'],
    ],
    transaction,
  });
}

function findById(questionId, setId, transaction) {
  return Question.findOne({
    where: {
      question_id: questionId,
      set_id: setId,
    },
    include: [
      {
        model: Choice,
        as: 'choices',
      },
    ],
    transaction,
  });
}

function getNextPosition(setId, transaction) {
  return Question.max('position', {
    where: { set_id: setId },
    transaction,
  }).then(max => (max || 0) + 1);
}

function create(data, transaction) {
  return Question.create(data, { transaction });
}

function createChoices(questionId, choices, transaction) {
  return Choice.bulkCreate(
    choices.map((choice, index) => ({
      question_id: questionId,
      choice_text: choice.choice_text.trim(),
      is_correct: choice.is_correct,
      position: index + 1,
    })),
    { transaction }
  );
}

function removeChoices(questionId, transaction) {
  return Choice.destroy({
    where: { question_id: questionId },
    transaction,
  });
}

function update(question, changes, transaction) {
  return question.update(changes, { transaction });
}

function remove(question, transaction) {
  return question.destroy({ transaction });
}

function findBySetAndPosition(setId, position) {
  return Question.findOne({
    where: {
      set_id: setId,
      position,
    },
    attributes: [
      'question_id',
      'question_text',
      'position',
    ],
    include: [
      {
        model: Choice,
        as: 'choices',
        attributes: [
          'choice_id',
          'choice_text',
          'position',
        ],
      },
    ],
    order: [
      [{ model: Choice, as: 'choices' }, 'position', 'ASC'],
    ],
  });
}

module.exports = {
  findAllBySet,
  findById,
  getNextPosition,
  create,
  createChoices,
  removeChoices,
  update,
  remove,
  findBySetAndPosition,
};
