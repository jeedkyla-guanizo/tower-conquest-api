
'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    const sessions = await queryInterface.sequelize.query(
      `SELECT session_id, question_set_id
       FROM sessions
       WHERE join_code = '276801'
       LIMIT 1`,
      { type: Sequelize.QueryTypes.SELECT }
    );

    if (!sessions.length) {
      throw new Error('Finished demo session 276801 was not found.');
    }

    const session = sessions[0];

    const players = await queryInterface.sequelize.query(
      `SELECT player_id
       FROM players
       WHERE session_id = :sessionId
       ORDER BY player_id ASC`,
      {
        replacements: { sessionId: session.session_id },
        type: Sequelize.QueryTypes.SELECT
      }
    );

    const questions = await queryInterface.sequelize.query(
      `SELECT question_id
       FROM questions
       WHERE set_id = :setId
       ORDER BY position ASC`,
      {
        replacements: { setId: session.question_set_id },
        type: Sequelize.QueryTypes.SELECT
      }
    );

    if (players.length !== 3) {
      throw new Error('Expected exactly 3 players in the demo session.');
    }

    if (questions.length < 2) {
      throw new Error('At least 2 questions are required.');
    }

    const playerPoints = [50, 40, 30];
    const now = new Date();
    const answers = [];

    for (let i = 0; i < players.length; i++) {
      for (const question of questions) {
        const choices = await queryInterface.sequelize.query(
          `SELECT choice_id
           FROM choices
           WHERE question_id = :questionId
             AND is_correct = true
           LIMIT 1`,
          {
            replacements: { questionId: question.question_id },
            type: Sequelize.QueryTypes.SELECT
          }
        );

        if (!choices.length) {
          throw new Error(
            `No correct choice found for question ${question.question_id}.`
          );
        }

        const existing = await queryInterface.sequelize.query(
          `SELECT answer_id
           FROM answers
           WHERE player_id = :playerId
             AND question_id = :questionId
           LIMIT 1`,
          {
            replacements: {
              playerId: players[i].player_id,
              questionId: question.question_id
            },
            type: Sequelize.QueryTypes.SELECT
          }
        );

        if (!existing.length) {
          answers.push({
            player_id: players[i].player_id,
            question_id: question.question_id,
            choice_id: choices[0].choice_id,
            is_correct: true,
            points: playerPoints[i],
            elapsed_ms: 10000,
            created_at: now
          });
        }
      }
    }

    if (answers.length > 0) {
      await queryInterface.bulkInsert('answers', answers);
    }
  },

  async down(queryInterface, Sequelize) {
    const sessions = await queryInterface.sequelize.query(
      `SELECT session_id
       FROM sessions
       WHERE join_code = '276801'
       LIMIT 1`,
      { type: Sequelize.QueryTypes.SELECT }
    );

    if (!sessions.length) return;

    const players = await queryInterface.sequelize.query(
      `SELECT player_id
       FROM players
       WHERE session_id = :sessionId`,
      {
        replacements: { sessionId: sessions[0].session_id },
        type: Sequelize.QueryTypes.SELECT
      }
    );

    const playerIds = players.map(player => player.player_id);

    if (playerIds.length > 0) {
      await queryInterface.bulkDelete('answers', {
        player_id: playerIds
      });
    }
  }
};
