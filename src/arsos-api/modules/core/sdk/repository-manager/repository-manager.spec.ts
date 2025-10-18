import { RepositoryManager } from './repository-manager';
import { DependencyContainer } from '../dependency-container';

describe('RepositoryManager', () => {
  it('should return the repository from RepositoryManager when calling get', () => {
    DependencyContainer.reset();
    const container = DependencyContainer.getInstance();
    const mockRepository = { foo: 'bar' };
    jest.spyOn(container, 'has').mockReturnValue(true);
    jest.spyOn(container, 'get').mockReturnValue(mockRepository);

    const actual = new RepositoryManager();

    expect(actual.get('authRepository')).toBe(mockRepository);
  });

  it('should create a new repository instance when calling get', () => {
    DependencyContainer.reset();
    const container = DependencyContainer.getInstance();
    const registerSpy = jest.spyOn(container, 'register');
    const mockRepository = { foo: 'bar' };
    jest.spyOn(container, 'has').mockReturnValueOnce(false);
    jest.spyOn(container, 'get').mockReturnValue(mockRepository);

    const actual = new RepositoryManager();

    jest.spyOn(container, 'has').mockReturnValue(true);
    expect(actual.get('authRepository')).toBe(mockRepository);
    expect(registerSpy).toHaveBeenCalled();
  });

  it('should throw an error when calling get with a non-existent repository', () => {
    DependencyContainer.reset();
    const container = DependencyContainer.getInstance();
    jest.spyOn(container, 'has').mockReturnValue(false);

    const actual = new RepositoryManager();

    try {
      actual.get('authRepository');
    } catch (error) {
      expect(error).toBeInstanceOf(Error);
    }
  });

  it('should create a instance with dependency array', () => {
    DependencyContainer.reset();
    const container = DependencyContainer.getInstance();
    const registerSpy = jest.spyOn(container, 'register');
    const mockRepository = { foo: 'bar' };
    jest.spyOn(container, 'has').mockReturnValueOnce(false);
    jest.spyOn(container, 'get').mockReturnValue(mockRepository);

    const actual = new RepositoryManager();

    jest.spyOn(container, 'has').mockReturnValue(true);
    expect(actual.get('scada')).toBe(mockRepository);
    expect(registerSpy).toHaveBeenCalledWith('scada', {
      channel: 'scada',
      signalRGateway: { foo: 'bar' },
    });
  });
});
