'use strict';

const password = require('../../src/security/password');

module.exports = {
  async up(queryInterface) {
    const hash = await password.hash('kyy212121');

    await queryInterface.bulkUpdate(
      'users',
      { password_hash: hash },
      { password_hash: null }
    );
  },

  async down() {
    // No rollback: preserve existing password hashes.
  },
};