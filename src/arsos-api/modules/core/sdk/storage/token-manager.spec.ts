import { TokenManager } from './token-manager';
import { DependencyContainer } from '../dependency-container';
import { LocalStorage } from './local-storage';
import { mock } from 'jest-mock-extended';

describe('TokenManager', () => {
  it('should throw an error when storage is not found in the dependency container', () => {
    const container = DependencyContainer.getInstance();
    jest.spyOn(container, 'has').mockReturnValue(false);
    const tokenManager = new TokenManager();
    expect(() => tokenManager.getToken()).toThrow(
      'Storage is not registered in the DependencyContainer.',
    );
  });

  it('should get token', () => {
    const { tokenManager, localStorage } = setup();

    tokenManager.setToken('foo');

    expect(localStorage.setItem).toHaveBeenCalledWith('jwt_token', 'foo');
  });

  it('should get refresh token', () => {
    const { tokenManager, localStorage } = setup();

    tokenManager.setRefreshToken('foo');

    expect(localStorage.setItem).toHaveBeenCalledWith('refresh_token', 'foo');
  });

  it('should get token', () => {
    const { tokenManager, localStorage } = setup();
    localStorage.getItem.mockReturnValueOnce('jwt_foo');

    const actual = tokenManager.getToken();

    expect(localStorage.getItem).toHaveBeenCalledWith('jwt_token');
    expect(actual).toBe('jwt_foo');
  });

  it('should get refresh token', () => {
    const { tokenManager, localStorage } = setup();
    localStorage.getItem.mockReturnValueOnce('refresh_foo');

    const actual = tokenManager.getRefreshToken();

    expect(localStorage.getItem).toHaveBeenCalledWith('refresh_token');
    expect(actual).toBe('refresh_foo');
  });

  it('should clear tokens', () => {
    const { tokenManager, localStorage } = setup();

    tokenManager.clearTokens();

    expect(localStorage.removeItem).toHaveBeenCalledWith('jwt_token');
    expect(localStorage.removeItem).toHaveBeenCalledWith('refresh_token');
  });

  it('should check if token exists', () => {
    const { tokenManager, localStorage } = setup();
    localStorage.getItem.mockReturnValueOnce('jwt_foo');

    const actual = tokenManager.hasToken('jwt_token');

    expect(localStorage.getItem).toHaveBeenCalledWith('jwt_token');
    expect(actual).toBe(true);
  });
});

function setup() {
  const localStorage = mock<LocalStorage>();
  const container = DependencyContainer.getInstance();
  jest.spyOn(container, 'has').mockReturnValue(true);
  jest.spyOn(container, 'get').mockReturnValue(localStorage);

  return {
    localStorage,
    tokenManager: new TokenManager(),
  };
}
