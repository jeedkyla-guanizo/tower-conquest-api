jest.mock('../../src/repositories/player.repository', () => ({
  findBySessionAndUser: jest.fn(),
  create: jest.fn(),
  findAllBySession: jest.fn(),
}));

jest.mock('../../src/repositories/session.repository', () => ({
  findByCode: jest.fn(),
}));

const playerRepository = require('../../src/repositories/player.repository');
const sessionRepository = require('../../src/repositories/session.repository');
const { join, list } = require('../../src/services/player.service');

describe('player.service', () => {
  const user = { user_id: 1 };
  const session = { session_id: 10, status: 'LOBBY' };

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('throws when session does not exist', async () => {
    sessionRepository.findByCode.mockResolvedValue(null);

    await expect(join('ABC123', user, 'Player1')).rejects.toMatchObject({
      code: 'SESSION_NOT_FOUND',
    });
  });

  test('returns existing player without creating another', async () => {
    const existingPlayer = { player_id: 5, nickname: 'Player1' };
    sessionRepository.findByCode.mockResolvedValue(session);
    playerRepository.findBySessionAndUser.mockResolvedValue(existingPlayer);

    const result = await join('ABC123', user, 'NewName');

    expect(result).toEqual({ player: existingPlayer, created: false });
    expect(playerRepository.create).not.toHaveBeenCalled();
  });

  test('throws when session is closed', async () => {
    sessionRepository.findByCode.mockResolvedValue({
      ...session,
      status: 'CLOSED',
    });
    playerRepository.findBySessionAndUser.mockResolvedValue(null);

    await expect(join('ABC123', user, 'Player1')).rejects.toMatchObject({
      code: 'SESSION_ENDED',
    });
  });

  test('throws when session has already started', async () => {
    sessionRepository.findByCode.mockResolvedValue({
      ...session,
      status: 'IN_PROGRESS',
    });
    playerRepository.findBySessionAndUser.mockResolvedValue(null);

    await expect(join('ABC123', user, 'Player1')).rejects.toMatchObject({
      code: 'SESSION_NOT_JOINABLE',
    });
  });

  test('creates a new player in the lobby', async () => {
    const newPlayer = { player_id: 8, nickname: 'Player1' };
    sessionRepository.findByCode.mockResolvedValue(session);
    playerRepository.findBySessionAndUser.mockResolvedValue(null);
    playerRepository.create.mockResolvedValue(newPlayer);

    const result = await join('ABC123', user, 'Player1');

    expect(result).toEqual({ player: newPlayer, created: true });
    expect(playerRepository.create).toHaveBeenCalledWith({
      session_id: 10,
      user_id: 1,
      nickname: 'Player1',
      score: 0,
      level: 1,
    });
  });

  test('lists players in a session', async () => {
    const players = [{ player_id: 1 }, { player_id: 2 }];
    sessionRepository.findByCode.mockResolvedValue(session);
    playerRepository.findAllBySession.mockResolvedValue(players);

    await expect(list('ABC123')).resolves.toEqual(players);
    expect(playerRepository.findAllBySession).toHaveBeenCalledWith(10);
  });
});