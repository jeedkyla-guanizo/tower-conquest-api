
const { badRequest } = require('../errors/app-error');

function validateLimit(req, res, next) {
  if (req.query.limit === undefined) {
    req.query.limit = 10;
    return next();
  }

  const limit = Number(req.query.limit);

  if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
    return next(
      badRequest(
        'INVALID_LEADERBOARD_LIMIT',
        'Limit must be an integer between 1 and 100.'
      )
    );
  }

  req.query.limit = limit;
  next();
}

module.exports = {
  validateLimit
};
