const express = require('express');
const router = express.Router();

const userController = require('../controllers/user.controller');
const authValidator = require('../validators/auth.validator');
const requireUser = require('../middlewares/require-user');

router.use(requireUser('ADMIN'));

router.get('/', userController.list);

router.patch(
  '/:id/role',
  authValidator.roleRules,
  userController.updateRole
);

module.exports = router;
