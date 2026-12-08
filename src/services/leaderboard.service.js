
const sessionRepository = require('../repositories/session.repository');
const leaderboardRepository = require('../repositories/leaderboard.repository');
const { rankPlayers } = require('./results.service');
const { notFound } = require('../errors/app-error');

async function list(code, limit = 10) {
  const session = await sessionRepository.findByCode(code);

  if (!session) {
    throw notFound('SESSION_NOT_FOUND', 'Session not found.');
  }

  const rows = await leaderboardRepository.findBySession(
  session.session_id,
  limit
  );

  const players = rows.map(player => ({
    school_id: String(player.User.school_id),
    nickname: String(player.nickname || player.User.username),
    score: Number(player.score),
    completed: Boolean(player.completed)
  }));

  const rankedPlayers = rankPlayers(players);

  return rankedPlayers.slice(0, limit);
}

module.exports = {
  list
};
