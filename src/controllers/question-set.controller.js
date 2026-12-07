const { matchedData } = require('express-validator');
const questionSetService = require('../services/question-set.service');
const { envelope } = require('../utils/paginate');

async function list(req, res) {
  const options = matchedData(req, { locations: ['query'] });

  const { count, rows } = await questionSetService.list(
    req.user,
    options
  );

  res.status(200).json(
    envelope(
      rows.map(questionSet => questionSet.toJSON()),
      count,
      options
    )
  );
}

async function get(req, res) {
  const { id } = matchedData(req, { locations: ['params'] });
  const { include } = matchedData(req, { locations: ['query'] });

  const questionSet = await questionSetService.get(
    id,
    req.user,
    { includeQuestions: include === 'questions' }
  );

  res.status(200).json(questionSet.toJSON());
}

async function create(req, res) {
  const data = matchedData(req, { locations: ['body'] });
  const questionSet = await questionSetService.create(data, req.user);

  res.status(201).json(questionSet.toJSON());
}

async function update(req, res) {
  const { id } = matchedData(req, { locations: ['params'] });
  const changes = matchedData(req, { locations: ['body'] });

  const questionSet = await questionSetService.update(id, changes, req.user);

  res.status(200).json(questionSet.toJSON());
}

async function uploadCover(req, res) {
  const { id } = matchedData(req, { locations: ['params'] });

  const questionSet = await questionSetService.update(
    id,
    { picture: req.file.filename },
    req.user
  );

  res.status(200).json(questionSet.toJSON());
}

async function remove(req, res) {
  const { id } = matchedData(req, { locations: ['params'] });

  await questionSetService.remove(id, req.user);

  res.status(204).send();
}

module.exports = {
  list,
  get,
  create,
  update,
  uploadCover,
  remove,
};
