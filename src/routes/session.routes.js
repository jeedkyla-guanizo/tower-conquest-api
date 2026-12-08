const express = require('express');
const router = express.Router();

const sessionController = require('../controllers/session.controller');
const sessionValidator = require('../validators/session.validator');

const answerController = require('../controllers/answer.controller');
const answerValidator = require('../validators/answer.validator');

const leaderboardController = require('../controllers/leaderboard.controller');
const leaderboardValidator = require('../validators/leaderboard.validator');

const requireUser = require('../middlewares/require-user');

// Create a game session.
router.post(
  '/',
  requireUser('HOST', 'ADMIN'),
  sessionValidator.validateQuestionSetId,
  sessionController.create
);

// Get current question without revealing correct answers.
router.get(
  '/:code/question',
  sessionValidator.validateCode,
  sessionController.getCurrentQuestion
);

// Submit a player's answer.
router.post(
  '/:code/answers',
  requireUser(),
  sessionValidator.validateCode,
  answerValidator.validateAnswer,
  answerController.submit
);

// Get session leaderboard.
router.get(
  '/:code/leaderboard',
  sessionValidator.validateCode,
  leaderboardValidator.validateLimit,
  leaderboardController.getLeaderboard
);

// Get session details.
router.get(
  '/:code',
  sessionValidator.validateCode,
  sessionController.get
);

// Update session status or current question position.
router.patch(
  '/:code',
  requireUser('HOST', 'ADMIN'),
  sessionValidator.validateCode,
  sessionValidator.validateSessionUpdate,
  sessionController.update
);

module.exports = router;
