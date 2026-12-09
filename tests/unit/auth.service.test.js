
jest.mock('../../src/repositories/user.repository', () => ({
  findForLogin: jest.fn(),
}));

jest.mock('../../src/security/password', () => ({
  matches: jest.fn(),
}));

jest.mock('../../src/security/token', () => ({
  issue: jest.fn(),
}));

const userRepository = require('../../src/repositories/user.repository');
const password = require('../../src/security/password');
const { login } = require('../../src/services/auth.service');

describe('login', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('throws the same error for an unknown school ID and an incorrect password', async () => {
    userRepository.findForLogin.mockResolvedValue(null);
    password.matches.mockResolvedValue(false);

    let unknownUserError;

    try {
      await login({
        school_id: 'UNKNOWN',
        password: 'wrong-password',
      });
    } catch (error) {
      unknownUserError = error;
    }

    userRepository.findForLogin.mockResolvedValue({
      user_id: 1,
      school_id: 'STUDENT001',
      password_hash: 'hashed-password',
    });

    password.matches.mockResolvedValue(false);

    let incorrectPasswordError;

    try {
      await login({
        school_id: 'STUDENT001',
        password: 'wrong-password',
      });
    } catch (error) {
      incorrectPasswordError = error;
    }

    expect(unknownUserError).toBeDefined();
    expect(incorrectPasswordError).toBeDefined();

    expect(unknownUserError.message).toBe(
      incorrectPasswordError.message
    );

    expect(unknownUserError.code).toBe(
      incorrectPasswordError.code
    );

    expect(unknownUserError.code).toBe('INVALID_CREDENTIALS');
  });
});
