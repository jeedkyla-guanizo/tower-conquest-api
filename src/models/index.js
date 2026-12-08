// ONE Sequelize instance (one connection pool) for the whole API.
const { Sequelize, DataTypes } = require('sequelize');
const env = require('../config/env');
const dbConfig = require('../config/database')[env.nodeEnv];

const sequelize = env.db.url
  ? new Sequelize(env.db.url, {
      dialect: 'postgres',
      logging: false,
      dialectOptions: env.db.ssl
        ? {
            ssl: {
              require: true,
              rejectUnauthorized: false,
            },
          }
        : {},
      pool: { max: 10, min: 0, idle: 10000 },
    })
  : new Sequelize(
      dbConfig.database,
      dbConfig.username,
      dbConfig.password,
      dbConfig
    );

// Load Models
const User = require('./user')(sequelize, DataTypes);
const QuestionSet = require('./question-set')(sequelize, DataTypes);
const GameSession = require('./game-session')(sequelize, DataTypes);
const Player = require('./player')(sequelize, DataTypes);
const Question = require('./question')(sequelize, DataTypes);
const Choice = require('./choice')(sequelize, DataTypes);
const Answer = require('./answer')(sequelize, DataTypes);

// User and Question Set Relationship
User.hasMany(QuestionSet, { foreignKey: 'host_id' });
QuestionSet.belongsTo(User, { foreignKey: 'host_id' });

// User and Session Relationship
User.hasMany(GameSession, { foreignKey: 'host_id' });
GameSession.belongsTo(User, { foreignKey: 'host_id' });

// Question Set and Session Relationship
QuestionSet.hasMany(GameSession, { foreignKey: 'question_set_id' });
GameSession.belongsTo(QuestionSet, { foreignKey: 'question_set_id' });

// Session and Player Relationship
GameSession.hasMany(Player, { foreignKey: 'session_id' });
Player.belongsTo(GameSession, { foreignKey: 'session_id' });

// User and Player Relationship
User.hasMany(Player, { foreignKey: 'user_id' });
Player.belongsTo(User, { foreignKey: 'user_id' });

// Question Set and Question Relationship
QuestionSet.hasMany(Question, {
  foreignKey: 'set_id',
  as: 'questions',
});
Question.belongsTo(QuestionSet, {
  foreignKey: 'set_id',
  as: 'questionSet',
});

// Question and Choice Relationship
Question.hasMany(Choice, {
  foreignKey: 'question_id',
  as: 'choices',
});
Choice.belongsTo(Question, {
  foreignKey: 'question_id',
  as: 'question',
});
// Player and Answer Relationship
Player.hasMany(Answer, {
  foreignKey: 'player_id',
  as: 'answers'
});

Answer.belongsTo(Player, {
  foreignKey: 'player_id',
  as: 'player'
});

// Question and Answer Relationship
Question.hasMany(Answer, {
  foreignKey: 'question_id',
  as: 'answers'
});

Answer.belongsTo(Question, {
  foreignKey: 'question_id',
  as: 'question'
});

// Choice and Answer Relationship
Choice.hasMany(Answer, {
  foreignKey: 'choice_id',
  as: 'answers'
});

Answer.belongsTo(Choice, {
  foreignKey: 'choice_id',
  as: 'choice'
});

module.exports = {
  sequelize,
  Sequelize,
  DataTypes,
  User,
  QuestionSet,
  GameSession,
  Player,
  Question,
  Choice,
  Answer
};