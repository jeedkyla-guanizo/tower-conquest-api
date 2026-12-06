'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('sessions', 'ended_at', {
      type: Sequelize.DATE,
      allowNull: true
    });

    await queryInterface.addColumn('players', 'completed', {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: false
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('players', 'completed');
    await queryInterface.removeColumn('sessions', 'ended_at');
  }
};