jest.mock('../../src/repositories/question-set.repository', () => ({
  findById: jest.fn(),
  findAll: jest.fn(),
  findAllByHost: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
}));

const repository = require('../../src/repositories/question-set.repository');
const service = require('../../src/services/question-set.service');

describe('question-set.service', () => {
  const host = { user_id: 1, role: 'HOST' };
  const admin = { user_id: 2, role: 'ADMIN' };
  const otherHost = { user_id: 3, role: 'HOST' };
  const ownSet = { set_id: 10, host_id: 1, is_public: false };

  afterEach(() => jest.clearAllMocks());

  test('lists all sets for admin', async () => {
    repository.findAll.mockResolvedValue([ownSet]);

    await expect(service.list(admin)).resolves.toEqual([ownSet]);
    expect(repository.findAll).toHaveBeenCalledTimes(1);
  });

  test('lists only host sets for a host', async () => {
    repository.findAllByHost.mockResolvedValue([ownSet]);

    await expect(service.list(host)).resolves.toEqual([ownSet]);
    expect(repository.findAllByHost).toHaveBeenCalledWith(1);
  });

  test('throws when question set does not exist', async () => {
    repository.findById.mockResolvedValue(null);

    await expect(service.get(99, host)).rejects.toMatchObject({
      code: 'QUESTION_SET_NOT_FOUND',
    });
  });

  test('allows owner to get private set', async () => {
    repository.findById.mockResolvedValue(ownSet);

    await expect(service.get(10, host)).resolves.toBe(ownSet);
  });

  test('allows admin to get another host private set', async () => {
    repository.findById.mockResolvedValue(ownSet);

    await expect(service.get(10, admin)).resolves.toBe(ownSet);
  });

  test('allows another host to get public set', async () => {
    repository.findById.mockResolvedValue({ ...ownSet, is_public: true });

    const result = await service.get(10, otherHost);

    expect(result.is_public).toBe(true);
  });

  test('blocks another host from private set', async () => {
    repository.findById.mockResolvedValue(ownSet);

    await expect(service.get(10, otherHost)).rejects.toMatchObject({
      status: 403,
    });
  });

  test('creates a set using the current host ID', async () => {
    repository.create.mockResolvedValue(ownSet);

    await service.create({ title: 'Tower Conquest' }, host);

    expect(repository.create).toHaveBeenCalledWith({
      title: 'Tower Conquest',
      host_id: 1,
    });
  });

  test('allows owner to update a set', async () => {
    repository.findById.mockResolvedValue(ownSet);
    repository.update.mockResolvedValue({ ...ownSet, title: 'Updated' });

    const result = await service.update(10, { title: 'Updated' }, host);

    expect(result.title).toBe('Updated');
    expect(repository.update).toHaveBeenCalledWith(ownSet, { title: 'Updated' });
  });

  test('blocks another host from updating a set', async () => {
    repository.findById.mockResolvedValue(ownSet);

    await expect(service.update(10, { title: 'Changed' }, otherHost))
      .rejects.toMatchObject({ status: 403 });
  });

  test('allows owner to remove a set', async () => {
    repository.findById.mockResolvedValue(ownSet);
    repository.remove.mockResolvedValue();

    await expect(service.remove(10, host)).resolves.toBeUndefined();
    expect(repository.remove).toHaveBeenCalledWith(ownSet);
  });

  test('blocks another host from removing a set', async () => {
    repository.findById.mockResolvedValue(ownSet);

    await expect(service.remove(10, otherHost))
      .rejects.toMatchObject({ status: 403 });
  });
});