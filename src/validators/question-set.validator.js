const { body, param, query } = require('express-validator');
const { pageRules, sortRules } = require('./list.validator');

const idParam = param('id')
  .isInt({ min: 1 })
  .withMessage('id must be a positive whole number')
  .toInt();

const title = () => body('title')
  .exists()
  .withMessage('title is required')
  .bail()
  .isString()
  .withMessage('title must be text')
  .bail()
  .trim()
  .isLength({ min: 3, max: 150 })
  .withMessage('title must be 3 to 150 characters long');

const subject = () => body('subject')
  .optional({ values: 'null' })
  .isString()
  .withMessage('subject must be text')
  .bail()
  .trim()
  .isLength({ max: 50 })
  .withMessage('subject must be at most 50 characters long');

const isPublic = () => body('is_public')
  .optional()
  .isBoolean({ strict: true })
  .withMessage('is_public must be true or false');

const listRules = [
  ...pageRules,
  ...sortRules(['set_id', 'title', 'subject', 'created_at']),
  query('q')
    .optional()
    .isString()
    .withMessage('q must be text')
    .bail()
    .trim()
    .isLength({ max: 150 })
    .withMessage('q must be at most 150 characters'),
];

const getRules = [
  idParam,
  query('include')
    .optional()
    .isIn(['questions'])
    .withMessage('include must be questions'),
];

const createRules = [
  title(),
  subject(),
  isPublic(),
];

const updateRules = [
  idParam,
  title().optional(),
  subject(),
  isPublic(),
  body().custom((value) => {
    const sent = Object.keys(value || {});

    if (!sent.some((key) =>
      ['title', 'subject', 'is_public'].includes(key)
    )) {
      throw new Error('send at least one of: title, subject, is_public');
    }

    return true;
  }),
];

module.exports = {
  idParam,
  listRules,
  getRules,
  createRules,
  updateRules,
};
