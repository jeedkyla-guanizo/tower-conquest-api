
const { body, param } = require('express-validator');

const idParam = param('id')
  .isInt({ min: 1 })
  .withMessage('id must be a positive whole number')
  .toInt();

const questionIdParam = param('questionId')
  .isInt({ min: 1 })
  .withMessage('questionId must be a positive whole number')
  .toInt();

const questionText = (optional = false) => {
  const rule = body('question_text');

  if (optional) {
    rule.optional();
  } else {
    rule.exists().withMessage('question_text is required').bail();
  }

  return rule
    .isString()
    .withMessage('question_text must be text')
    .bail()
    .trim()
    .isLength({ min: 3, max: 1000 })
    .withMessage('question_text must be 3 to 1000 characters');
};

const choicesRule = (optional = false) => {
  const rule = body('choices');

  if (optional) {
    rule.optional();
  }

  return rule
    .isArray({ min: 2 })
    .withMessage('at least 2 choices are required')
    .bail()
    .custom((choices) => {
      const validChoices = choices.every((choice) =>
        choice &&
        typeof choice.choice_text === 'string' &&
        choice.choice_text.trim().length > 0 &&
        choice.choice_text.trim().length <= 255 &&
        typeof choice.is_correct === 'boolean'
      );

      if (!validChoices) {
        throw new Error('each choice needs valid choice_text and is_correct');
      }

      const correctCount = choices.filter(
        (choice) => choice.is_correct === true
      ).length;

      if (correctCount !== 1) {
        throw new Error('exactly one choice must be correct');
      }

      return true;
    });
};

const createRules = [
  idParam,
  questionText(),
  choicesRule(),
];

const updateRules = [
  idParam,
  questionIdParam,
  questionText(true),
  choicesRule(true),
  body().custom((value) => {
    const sent = Object.keys(value || {});

    if (!sent.some((key) => ['question_text', 'choices'].includes(key))) {
      throw new Error('send question_text or choices');
    }

    return true;
  }),
];

const deleteRules = [
  idParam,
  questionIdParam,
];

module.exports = {
  idParam,
  questionIdParam,
  createRules,
  updateRules,
  deleteRules,
};
