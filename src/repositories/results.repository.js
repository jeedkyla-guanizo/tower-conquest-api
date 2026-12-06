const { sequelize } = require('../models');
const { QueryTypes } = require('sequelize');

async function findFinishedGamePlayers(since) {
  const sql = `
    SELECT
      s.join_code AS session_code,
      s.created_at AS started_at,
      s.ended_at AS ended_at,
      u.school_id,
      COALESCE(p.nickname, u.username) AS nickname,
      p.score,
      p.completed
    FROM sessions s
    JOIN players p ON p.session_id = s.session_id
    JOIN users u ON u.user_id = p.user_id
    WHERE s.status = 'CLOSED'
      AND s.ended_at IS NOT NULL
      AND (:since IS NULL OR s.ended_at > :since)
    ORDER BY s.ended_at, p.score DESC
  `;

  return sequelize.query(sql, {
    type: QueryTypes.SELECT,
    replacements: {
      since: since ? since.toISOString() : null
    }
  });
}

module.exports = {
  findFinishedGamePlayers
};