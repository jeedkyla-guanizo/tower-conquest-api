
'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('answers', {
      answer_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },

      player_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'players',
          key: 'player_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },

      question_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'questions',
          key: 'question_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },

      choice_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'choices',
          key: 'choice_id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },

      is_correct: {
        type: Sequelize.BOOLEAN,
        allowNull: false
      },

      points: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0
      },

      elapsed_ms: {
        type: Sequelize.INTEGER,
        allowNull: false
      },

      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }
    });

    await queryInterface.addConstraint('answers', {
      fields: ['player_id', 'question_id'],
      type: 'unique',
      name: 'answers_player_question_unique'
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('answers');
  }
};
