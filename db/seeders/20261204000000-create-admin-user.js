'use strict';

require('dotenv').config();

const password = require('../../src/security/password');

module.exports = {
  async up(queryInterface) {
    const plainPassword = process.env.ADMIN_PASSWORD;

    if (!plainPassword) {
      console.log('Admin seeder skipped: ADMIN_PASSWORD is not set.');
      return;
    }

    if (plainPassword.length < 12) {
      throw new Error('ADMIN_PASSWORD must be at least 12 characters.');
    }

    const hash = await password.hash(plainPassword);

    await queryInterface.bulkInsert('users', [
      {
        username: 'admin_john',
        school_id: 'TC-ADMIN-0001',
        full_name: 'John Alvarez',
        email: 'admin@towerconquest.test',
        role: 'ADMIN',
        password_hash: hash,
        created_at: new Date(),
        updated_at: new Date()
      }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete(
      'users',
      { school_id: 'TC-ADMIN-0001' }
    );
  }
};