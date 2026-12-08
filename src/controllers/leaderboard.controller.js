
const leaderboardService = require('../services/leaderboard.service');

async function getLeaderboard(req, res, next) {
  try {
    const limit = req.query.limit === undefined
      ? 10
      : Number(req.query.limit);

    const players = await leaderboardService.list(
      req.params.code,
      limit
    );

    res.status(200).json({
      data: players
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getLeaderboard
};
