

const sessionService = require('../services/session.service');

async function create(req, res, next) {
  try {
    const session = await sessionService.create(
      req.user,
      req.body.question_set_id
    );

    res.status(201).json({
      data: session
    });
  } catch (error) {
    next(error);
  }
}

async function get(req, res, next) {
  try {
    const session = await sessionService.get(req.params.code);

    res.status(200).json({
      data: session
    });
  } catch (error) {
    next(error);
  }
}

async function getCurrentQuestion(req, res, next) {
  try {
    const question = await sessionService.getCurrentQuestion(
      req.params.code
    );

    res.status(200).json({
      data: question
    });
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  try {
    let session;

    if (Object.prototype.hasOwnProperty.call(req.body, 'current_position')) {
      session = await sessionService.updateCurrentPosition(
        req.params.code,
        req.body.current_position,
        req.user
      );
    } else {
      session = await sessionService.updateStatus(
        req.params.code,
        req.body.status,
        req.user
      );
    }

    res.status(200).json({
      data: session
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  create,
  get,
  getCurrentQuestion,
  update
};
