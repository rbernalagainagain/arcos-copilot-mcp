import { mock } from 'jest-mock-extended';
import { HttpService } from '@arsos/sdk';
import { AuthHttpRepository } from './auth-http.repository';
import { TokenManager } from '../../sdk/storage/token-manager';

describe('AuthHttpRepository', () => {
  it('should log in successfully and set the token', async () => {
    const { authHttpRepository, http, tokenManager } = setup();
    http.post.mockResolvedValue({
      token: 'mockToken',
      user: 'mockUser',
    });

    await authHttpRepository.login('testUser', 'testPass');

    expect(http.post).toHaveBeenCalledWith('/api/arsos-api/auth', {
      user: 'testUser',
      pass: 'testPass',
    });
    expect(tokenManager.setToken).toHaveBeenCalledWith('mockToken');
  });

  it('should throw an error when login response is invalid', async () => {
    const { authHttpRepository, http } = setup();
    http.post.mockResolvedValue({});

    await expect(
      authHttpRepository.login('testUser', 'testPass'),
    ).rejects.toThrow('Invalid token response');
  });

  it('should make the correct HTTP POST request for login', async () => {
    const { authHttpRepository, http } = setup();
    http.post.mockResolvedValue({
      token: 'mockToken',
      refreshToken: 'mockRefreshToken',
      user: 'mockUser',
    });

    await authHttpRepository.login('username', 'password');

    expect(http.post).toHaveBeenCalledWith('/api/arsos-api/auth', {
      user: 'username',
      pass: 'password',
    });
  });

  it('should refresh the token', async () => {
    const { authHttpRepository, tokenManager, http } = setup();
    const consoleSpy = jest.spyOn(global.console, 'debug');

    tokenManager.getRefreshToken.mockReturnValue('refreshToken');
    http.post.mockResolvedValue({
      token: 'newToken',
      user: 'mockUser',
    });

    await authHttpRepository.refreshToken();

    expect(http.post).toHaveBeenCalledWith('/api/arsos-api/auth/renew', {});
    expect(tokenManager.setToken).toHaveBeenCalledWith('newToken');
    expect(consoleSpy).toHaveBeenCalled();
  });

  it('should throw an error when the token refresh fails', async () => {
    const { authHttpRepository, tokenManager, http } = setup();

    tokenManager.getRefreshToken.mockReturnValue('refreshToken');
    http.post.mockResolvedValue({});

    await expect(authHttpRepository.refreshToken()).rejects.toThrow(
      'Invalid token response',
    );
  });

  it('should logout the user by clearing all tokens', async () => {
    const { authHttpRepository, tokenManager } = setup();

    await authHttpRepository.logout();

    expect(tokenManager.clearTokens).toHaveBeenCalledTimes(1);
  });
});

function setup() {
  const http = mock<HttpService>();
  const tokenManager = mock<TokenManager>();

  return {
    http,
    tokenManager,
    authHttpRepository: new AuthHttpRepository(http, tokenManager),
  };
}
