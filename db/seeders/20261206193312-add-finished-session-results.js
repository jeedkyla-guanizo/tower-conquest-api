'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    const questionSets = await queryInterface.sequelize.query(
      `SELECT set_id FROM question_sets
       WHERE host_id = 4
       ORDER BY set_id ASC
       LIMIT 1`,
      { type: Sequelize.QueryTypes.SELECT }
    );

    if (questionSets.length === 0) {
      throw new Error('No question set found for host 4.');
    }

    const existingSession = await queryInterface.sequelize.query(
      `SELECT session_id FROM sessions
       WHERE join_code = '276801'
       LIMIT 1`,
      { type: Sequelize.QueryTypes.SELECT }
    );

    if (existingSession.length > 0) {
      throw new Error('Session 276801 already exists.');
    }

    const now = new Date();

    await queryInterface.bulkInsert('sessions', [
      {
        host_id: 4,
        question_set_id: questionSets[0].set_id,
        join_code: '276801',
        status: 'CLOSED',
        current_wave: 1,
        tower_health: 100,
        created_at: now,
        ended_at: now
      }
    ]);

    const sessions = await queryInterface.sequelize.query(
      `SELECT session_id FROM sessions
       WHERE join_code = '276801'
       LIMIT 1`,
      { type: Sequelize.QueryTypes.SELECT }
    );

    const players = await queryInterface.sequelize.query(
      `SELECT user_id FROM users
       WHERE role = 'PLAYER'
       ORDER BY user_id
       LIMIT 3`,
      { type: Sequelize.QueryTypes.SELECT }
    );

    if (players.length < 3) {
      throw new Error('At least 3 PLAYER users are required.');
    }

    await queryInterface.bulkInsert(
      'players',
      players.map((player, index) => ({
        user_id: player.user_id,
        session_id: sessions[0].session_id,
        nickname: null,
        score: [100, 80, 60][index],
        level: 1,
        completed: true,
        created_at: now
      }))
    );
  },

  async down(queryInterface, Sequelize) {
    const sessions = await queryInterface.sequelize.query(
      `SELECT session_id FROM sessions
       WHERE join_code = '276801'`,
      { type: Sequelize.QueryTypes.SELECT }
    );

    if (sessions.length > 0) {
      await queryInterface.bulkDelete('players', {
        session_id: sessions.map((session) => session.session_id)
      });
    }

    await queryInterface.bulkDelete('sessions', {
      join_code: '276801'
    });
  }
};