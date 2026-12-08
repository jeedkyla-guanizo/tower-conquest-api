
const { matchedData } = require('express-validator');
const questionService = require('../services/question.service');

async function list(req, res) {
  const { id } = matchedData(req, { locations: ['params'] });
  const questions = await questionService.list(id, req.user);

  res.status(200).json(
    questions.map(question => question.toJSON())
  );
}

async function create(req, res) {
  const { id } = matchedData(req, { locations: ['params'] });
  const data = matchedData(req, { locations: ['body'] });

  const question = await questionService.create(id, data, req.user);

  res.status(201).json(question.toJSON());
}

async function update(req, res) {
  const { id, questionId } = matchedData(req, {
    locations: ['params'],
  });
  const changes = matchedData(req, { locations: ['body'] });

  const question = await questionService.update(
    id,
    questionId,
    changes,
    req.user
  );

  res.status(200).json(question.toJSON());
}

async function remove(req, res) {
  const { id, questionId } = matchedData(req, {
    locations: ['params'],
  });

  await questionService.remove(id, questionId, req.user);

  res.status(204).send();
}

module.exports = {
  list,
  create,
  update,
  remove,
};
