
const { validationResult } = require('express-validator');
const { createRules } = require('../../src/validators/question.validator');

async function validateCreateQuestion(body) {
  const req = {
    body,
    params: { id: '1' },
  };

  for (const rule of createRules) {
    await rule.run(req);
  }

  return validationResult(req);
}

describe('question validator', () => {
  test('rejects two correct choices', async () => {
    const result = await validateCreateQuestion({
      question_text: 'What is 2 + 2?',
      choices: [
        { choice_text: 'Four', is_correct: true },
        { choice_text: 'Five', is_correct: true },
      ],
    });

    expect(result.isEmpty()).toBe(false);
    expect(
      result.array().some((error) =>
        error.msg === 'exactly one choice must be correct'
      )
    ).toBe(true);
  });
});
