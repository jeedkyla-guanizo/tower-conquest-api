jest.mock('../../src/repositories/health.repository', () => ({
  ping: jest.fn(),
}));

const healthRepository = require('../../src/repositories/health.repository');
const { checkDatabase } = require('../../src/services/health.service');

describe('health.service', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('returns up when database responds', async () => {
    healthRepository.ping.mockResolvedValue();

    const result = await checkDatabase();

    expect(result).toBe('up');
    expect(healthRepository.ping).toHaveBeenCalledTimes(1);
  });

  test('returns down when database fails', async () => {
    healthRepository.ping.mockRejectedValue(new Error('Database error'));

    const result = await checkDatabase();

    expect(result).toBe('down');
    expect(healthRepository.ping).toHaveBeenCalledTimes(1);
  });
});