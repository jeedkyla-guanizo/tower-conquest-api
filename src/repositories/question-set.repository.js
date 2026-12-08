const { Op } = require('sequelize');
const {
  QuestionSet,
  Question,
  Choice,
} = require('../models');
const { toOffset } = require('../utils/paginate');

const allowedSortColumns = [
  'set_id',
  'title',
  'subject',
  'created_at',
];

function buildListOptions({
  page = 1,
  limit = 10,
  sort = 'set_id',
  order = 'asc',
  q,
} = {}) {
  const where = {};

  if (q) {
    where[Op.or] = [
      { title: { [Op.iLike]: `%${q}%` } },
      { subject: { [Op.iLike]: `%${q}%` } },
    ];
  }

  const sortColumn = allowedSortColumns.includes(sort)
    ? sort
    : 'set_id';

  return {
    where,
    order: [[sortColumn, order === 'desc' ? 'DESC' : 'ASC']],
    ...toOffset({ page, limit }),
  };
}

function findAll(options) {
  return QuestionSet.findAndCountAll(
    buildListOptions(options)
  );
}

function findAllByHost(hostId, options) {
  const listOptions = buildListOptions(options);

  return QuestionSet.findAndCountAll({
    ...listOptions,
    where: {
      ...listOptions.where,
      host_id: hostId,
    },
  });
}

function findById(id, { includeQuestions = false } = {}) {
  if (!includeQuestions) {
    return QuestionSet.findByPk(id);
  }

  return QuestionSet.findByPk(id, {
    include: [
      {
        model: Question,
        as: 'questions',
        include: [
          {
            model: Choice,
            as: 'choices',
          },
        ],
      },
    ],
    order: [
      [{ model: Question, as: 'questions' }, 'position', 'ASC'],
      [
        { model: Question, as: 'questions' },
        { model: Choice, as: 'choices' },
        'position',
        'ASC',
      ],
    ],
  });
}

function create(data) {
  return QuestionSet.create(data);
}

function update(questionSet, changes) {
  return questionSet.update(changes);
}

function remove(questionSet) {
  return questionSet.destroy();
}

module.exports = {
  findAll,
  findAllByHost,
  findById,
  create,
  update,
  remove,
};
