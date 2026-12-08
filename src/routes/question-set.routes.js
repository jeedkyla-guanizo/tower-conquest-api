const { Router } = require('express');

const controller = require('../controllers/question-set.controller');
const questionController = require('../controllers/question.controller');

const rules = require('../validators/question-set.validator');
const questionRules = require('../validators/question.validator');

const validate = require('../middlewares/validate');
const requireUser = require('../middlewares/require-user');
const uploadCover = require('../middlewares/upload-cover');

const router = Router();

router.use(requireUser('HOST', 'ADMIN'));

// Question Set list
router.get(
  '/',
  rules.listRules,
  validate,
  controller.list
);

// Create Question Set
router.post(
  '/',
  rules.createRules,
  validate,
  controller.create
);

// List questions
router.get(
  '/:id/questions',
  questionRules.idParam,
  validate,
  questionController.list
);

// Add question
router.post(
  '/:id/questions',
  questionRules.createRules,
  validate,
  questionController.create
);

// Update question
router.patch(
  '/:id/questions/:questionId',
  questionRules.updateRules,
  validate,
  questionController.update
);

// Delete question
router.delete(
  '/:id/questions/:questionId',
  questionRules.deleteRules,
  validate,
  questionController.remove
);

// Upload Question Set cover
router.put(
  '/:id/cover',
  rules.idParam,
  validate,
  uploadCover,
  controller.uploadCover
);

// Get one Question Set
router.get(
  '/:id',
  rules.getRules,
  validate,
  controller.get
);

// Update Question Set
router.patch(
  '/:id',
  rules.updateRules,
  validate,
  controller.update
);

// Delete Question Set
router.delete(
  '/:id',
  rules.idParam,
  validate,
  controller.remove
);

module.exports = router;
