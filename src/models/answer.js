
module.exports = (sequelize, DataTypes) => {
  const Answer = sequelize.define(
    'Answer',
    {
      answer_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      player_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      question_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      choice_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      is_correct: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
      },
      points: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      elapsed_ms: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      tableName: 'answers',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: false,
    }
  );

  return Answer;
};
