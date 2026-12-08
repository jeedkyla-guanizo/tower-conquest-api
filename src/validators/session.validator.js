const { badRequest, conflict } = require('../errors/app-error');

function validateCode(req, res, next) {
  const { code } = req.params;

  if (!/^\d{6}$/.test(code)) {
    return next(
      badRequest('INVALID_JOIN_CODE', 'Join code must contain 6 digits.')
    );
  }

  next();
}

function validateSessionUpdate(req, res, next) {
  const body = req.body || {};

  const hasStatus = Object.prototype.hasOwnProperty.call(body, 'status');
  const hasPosition = Object.prototype.hasOwnProperty.call(
    body,
    'current_position'
  );

  if (hasStatus === hasPosition) {
    return next(
      badRequest(
        'INVALID_SESSION_UPDATE',
        'Provide either status or current_position.'
      )
    );
  }

  if (hasStatus) {
    const allowedStatuses = ['RUNNING', 'CLOSED'];

    if (!allowedStatuses.includes(body.status)) {
      return next(
        conflict('INVALID_STATUS', 'Status must be RUNNING or CLOSED.')
      );
    }

    return next();
  }

  if (!Number.isInteger(body.current_position) || body.current_position <= 0) {
    return next(
      badRequest(
        'INVALID_CURRENT_POSITION',
        'current_position must be a positive integer.'
      )
    );
  }

  next();
}

function validateQuestionSetId(req, res, next) {
  const { question_set_id } = req.body;

  if (!Number.isInteger(question_set_id) || question_set_id <= 0) {
    return next(
      badRequest(
        'INVALID_QUESTION_SET_ID',
        'A valid question_set_id is required.'
      )
    );
  }

  next();
}

module.exports = {
  validateCode,
  validateSessionUpdate,
  validateQuestionSetId
};
