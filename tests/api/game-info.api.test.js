
const { app, request } = require('../setup/helpers');

describe('Game Info API', () => {
  test('GET /game-info returns the game information', async () => {
    const res = await request(app)
      .get('/api/v1/game-info');

    expect(res.status).toBe(200);
    expect(res.body.slug).toBe('tower-conquest');
    expect(res.body.name).toBe('Tower Conquest');
    expect(res.body.team).toBeDefined();
    expect(res.body.developer).toBeDefined();
    expect(res.body.description).toBeDefined();
    expect(res.body.min_players).toBe(1);
    expect(res.body.max_players).toBe(30);
    expect(res.body.version).toBeDefined();
  });
});
