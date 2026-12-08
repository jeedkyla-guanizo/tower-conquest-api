
'use strict';

const questionData = [
  {
    question_text: 'What is the capital of the Philippines?',
    position: 1,
    choices: [
      { choice_text: 'Manila', is_correct: true, position: 1 },
      { choice_text: 'Cebu', is_correct: false, position: 2 },
    ],
  },
  {
    question_text: 'Which planet is known as the Red Planet?',
    position: 2,
    choices: [
      { choice_text: 'Mars', is_correct: true, position: 1 },
      { choice_text: 'Venus', is_correct: false, position: 2 },
    ],
  },
];

module.exports = {
  async up(queryInterface, Sequelize) {
    const sets = await queryInterface.sequelize.query(
      `SELECT set_id
       FROM question_sets
       WHERE host_id = :hostId
         AND title = :title
       LIMIT 1`,
      {
        replacements: {
          hostId: 4,
          title: 'Tower Conquest Demo Set',
        },
        type: Sequelize.QueryTypes.SELECT,
      }
    );

    if (!sets.length) {
      throw new Error('Tower Conquest Demo Set was not found.');
    }

    const setId = sets[0].set_id;

    for (const item of questionData) {
      let questions = await queryInterface.sequelize.query(
        `SELECT question_id
         FROM questions
         WHERE set_id = :setId
           AND question_text = :questionText
         LIMIT 1`,
        {
          replacements: {
            setId,
            questionText: item.question_text,
          },
          type: Sequelize.QueryTypes.SELECT,
        }
      );

      if (!questions.length) {
        await queryInterface.bulkInsert('questions', [
          {
            set_id: setId,
            question_text: item.question_text,
            position: item.position,
            created_at: new Date(),
          },
        ]);

        questions = await queryInterface.sequelize.query(
          `SELECT question_id
           FROM questions
           WHERE set_id = :setId
             AND question_text = :questionText
           LIMIT 1`,
          {
            replacements: {
              setId,
              questionText: item.question_text,
            },
            type: Sequelize.QueryTypes.SELECT,
          }
        );
      }

      const questionId = questions[0].question_id;

      for (const choice of item.choices) {
        const existingChoices = await queryInterface.sequelize.query(
          `SELECT choice_id
           FROM choices
           WHERE question_id = :questionId
             AND choice_text = :choiceText
           LIMIT 1`,
          {
            replacements: {
              questionId,
              choiceText: choice.choice_text,
            },
            type: Sequelize.QueryTypes.SELECT,
          }
        );

        if (!existingChoices.length) {
          await queryInterface.bulkInsert('choices', [
            {
              question_id: questionId,
              choice_text: choice.choice_text,
              is_correct: choice.is_correct,
              position: choice.position,
              created_at: new Date(),
            },
          ]);
        }
      }
    }
  },

  async down(queryInterface, Sequelize) {
    const sets = await queryInterface.sequelize.query(
      `SELECT set_id
       FROM question_sets
       WHERE host_id = :hostId
         AND title = :title
       LIMIT 1`,
      {
        replacements: {
          hostId: 4,
          title: 'Tower Conquest Demo Set',
        },
        type: Sequelize.QueryTypes.SELECT,
      }
    );

    if (!sets.length) return;

    const setId = sets[0].set_id;
    const questionTexts = questionData.map(item => item.question_text);

    const questions = await queryInterface.sequelize.query(
      `SELECT question_id
       FROM questions
       WHERE set_id = :setId
         AND question_text IN (:questionTexts)`,
      {
        replacements: { setId, questionTexts },
        type: Sequelize.QueryTypes.SELECT,
      }
    );

    const questionIds = questions.map(item => item.question_id);

    if (questionIds.length) {
      await queryInterface.bulkDelete('choices', {
        question_id: questionIds,
      });

      await queryInterface.bulkDelete('questions', {
        question_id: questionIds,
      });
    }
  },
};
