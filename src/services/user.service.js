const userRepository = require('../repositories/user.repository');
const { conflict, notFound } = require('../errors/app-error');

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

async function list() {
  const users = await userRepository.findAll();
  return users.map(toJson);
}

async function updateRole(id, role, currentUser) {
  if (Number(id) === currentUser.user_id) {
    throw conflict(
      'CANNOT_CHANGE_OWN_ROLE',
      'You cannot change your own role.'
    );
  }

  const user = await userRepository.findById(Number(id));

  if (!user) {
    throw notFound('USER_NOT_FOUND', 'User not found.');
  }

  const updatedUser = await userRepository.update(user, { role });

  return toJson(updatedUser);
}

module.exports = {
  list,
  updateRole,
};
