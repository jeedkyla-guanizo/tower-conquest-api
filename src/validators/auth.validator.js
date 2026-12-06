
const { body, validationResult, matchedData } = require('express-validator');
const { badRequest } = require('../errors/app-error');

const register = [
  body('username')
  .optional()
  .isString()
  .trim()
  .notEmpty()
  .withMessage('Username must not be empty.'),
  
  body('school_id')
    .isString()
    .trim()
    .matches(/^[A-Za-z0-9-]+$/)
    .withMessage('Invalid school ID.'),

  body('full_name')
    .isString()
    .trim()
    .notEmpty()
    .withMessage('Full name is required.'),

  body('email')
    .isString()
    .trim()
    .isEmail()
    .withMessage('Valid email is required.'),

  body('password')
    .isString()
    .isLength({ min: 8, max: 72 })
    .matches(/[A-Za-z]/)
    .matches(/[0-9]/)
    .withMessage('Password must be 8-72 characters with a letter and a number.'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return next(badRequest('VALIDATION_ERROR', 'Invalid registration data.', errors.array()));
    }

    req.body = matchedData(req);
    next();
  },
];

const login = [
  body('school_id').isString().notEmpty(),
  body('password').isString().notEmpty(),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return next(badRequest('VALIDATION_ERROR', 'Invalid login data.', errors.array()));
    }

    req.body = matchedData(req);
    next();
  },
];

const roleRules = [
  body('role')
    .isIn(['PLAYER', 'HOST', 'ADMIN'])
    .withMessage('Invalid role.'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return next(badRequest('VALIDATION_ERROR', 'Invalid role.', errors.array()));
    }

    req.body = matchedData(req);
    next();
  },
];

module.exports = { register, login, roleRules };
