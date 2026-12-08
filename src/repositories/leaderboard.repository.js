
const { Player, User } = require('../models');

async function findBySession(sessionId, limit = 10) {
  return Player.findAll({
    attributes: [
      'player_id',
      'nickname',
      'score',
      'completed',
      'created_at'
    ],
    where: {
      session_id: sessionId
    },
    include: [
      {
        model: User,
        attributes: ['username', 'school_id']
      }
    ],
    order: [
      ['score', 'DESC'],
      ['created_at', 'ASC']
    ],
    limit
  });
}

module.exports = {
  findBySession
};
