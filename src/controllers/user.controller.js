const userService = require('../services/user.service');

async function list(req, res, next) {
  try {
    const users = await userService.list();

    res.status(200).json({
      data: users,
    });
  } catch (error) {
    next(error);
  }
}

async function updateRole(req, res, next) {
  try {
    const user = await userService.updateRole(
      req.params.id,
      req.body.role,
      req.user
    );

    res.status(200).json({
      user,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  list,
  updateRole,
};
