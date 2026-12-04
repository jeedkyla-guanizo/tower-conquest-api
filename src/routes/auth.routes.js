const { Router } = require('express');
const authController = require('../controllers/auth.controller');
const authValidator = require('../validators/auth.validator');
const currentUser = require('../middlewares/current-user');
const requireUser = require('../middlewares/require-user');

const router = Router();

router.post('/register', authValidator.register, authController.register);
router.post('/login', authValidator.login, authController.login);

router.get('/me', currentUser, requireUser(), authController.me);

module.exports = router;
