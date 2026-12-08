
const { badRequest } = require('../errors/app-error');

function validateAnswer(req, res, next) {
  const body = req.body || {};
  const allowedFields = ['question_id', 'choice_id'];

  const hasExtraFields = Object.keys(body).some(
    field => !allowedFields.includes(field)
  );

  if (hasExtraFields) {
    return next(
      badRequest(
        'INVALID_ANSWER_FIELDS',
        'Only question_id and choice_id are allowed.'
      )
    );
  }

  if (!Number.isInteger(body.question_id) || body.question_id <= 0) {
    return next(
      badRequest(
        'INVALID_QUESTION_ID',
        'A valid question_id is required.'
      )
    );
  }

  if (!Number.isInteger(body.choice_id) || body.choice_id <= 0) {
    return next(
      badRequest(
        'INVALID_CHOICE_ID',
        'A valid choice_id is required.'
      )
    );
  }

  next();
}

module.exports = {
  validateAnswer
};
