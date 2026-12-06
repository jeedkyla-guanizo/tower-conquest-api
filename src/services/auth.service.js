
const userRepository = require('../repositories/user.repository');
const password = require('../security/password');
const token = require('../security/token');
const { conflict, unauthorized } = require('../errors/app-error');

// Public user data only. Never include password_hash.
function toJson(user) {
  return {
    user_id: user.user_id,
    username: user.username,
    school_id: user.school_id,
    full_name: user.full_name,
    email: user.email,
    role: user.role,
  };
}

async function register(data) {
  const existingSchoolId = await userRepository.findBySchoolId(data.school_id);

  if (existingSchoolId) {
    throw conflict('SCHOOL_ID_EXISTS', 'School ID is already registered.');
  }

  const existingEmail = await userRepository.findByEmail(data.email);

  if (existingEmail) {
    throw conflict('EMAIL_EXISTS', 'Email is already registered.');
  }

  const passwordHash = await password.hash(data.password);

  const user = await userRepository.create({
  username: data.username || data.school_id,
  school_id: data.school_id,
  full_name: data.full_name,
  email: data.email,
  password_hash: passwordHash,
});
  return {
    user: toJson(user),
  };
}

async function login(data) {
  const user = await userRepository.findForLogin(data.school_id);

  const validPassword = await password.matches(
    data.password,
    user ? user.password_hash : null
  );

  if (!user || !validPassword) {
    throw unauthorized(
      'Invalid school ID or password.',
      'INVALID_CREDENTIALS'
    );
  }

  return {
    user: toJson(user),
    token: token.issue(user),
  };
}

function getMe(user) {
  return toJson(user);
}

module.exports = {
  register,
  login,
  getMe,
};
