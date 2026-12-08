
const answerService = require('../services/answer.service');

async function submit(req, res, next) {
  try {
    const result = await answerService.submit(
      req.params.code,
      req.user,
      req.body.question_id,
      req.body.choice_id
    );

    res.status(201).json({
      data: result
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  submit
};
