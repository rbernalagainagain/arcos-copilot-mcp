import { AuthService } from './auth.service';
import { mock } from 'jest-mock-extended';
import { AuthRepository } from '../domain/auth.repository';

describe('AuthService', () => {
  it('should call authRepository.login with correct username and password', async () => {
    const { authRepository, authService } = setup();
    const username = 'testuser';
    const password = 'password123';

    await authService.login(username, password);

    expect(authRepository.login).toHaveBeenCalledWith(username, password);
    expect(authRepository.login).toHaveBeenCalledTimes(1);
  });

  it('should throw an error if authRepository.login fails', async () => {
    const { authRepository, authService } = setup();
    const username = 'testuser';
    const password = 'wrongpassword';
    const error = new Error('Invalid credentials');
    jest.spyOn(authRepository, 'login').mockRejectedValueOnce(error);

    await expect(authService.login(username, password)).rejects.toThrow(
      'Invalid credentials',
    );
  });

  it('should call authRepository.refreshToken once', async () => {
    const { authRepository, authService } = setup();

    await authService.refreshToken();

    expect(authRepository.refreshToken).toHaveBeenCalledTimes(1);
  });

  it('should call authRepository.logout once', async () => {
    const { authRepository, authService } = setup();

    await authService.logout();

    expect(authRepository.logout).toHaveBeenCalledTimes(1);
  });

  it('should throw an error if authRepository.logout fails', async () => {
    const { authRepository, authService } = setup();
    const error = new Error('Logout failed');
    jest.spyOn(authRepository, 'logout').mockRejectedValueOnce(error);

    await expect(authService.logout()).rejects.toThrow('Logout failed');
  });

  it('should throw an error if authRepository.refreshToken fails', async () => {
    const { authRepository, authService } = setup();
    const error = new Error('Token refresh failed');
    jest.spyOn(authRepository, 'refreshToken').mockRejectedValueOnce(error);

    await expect(authService.refreshToken()).rejects.toThrow(
      'Token refresh failed',
    );
  });
});

function setup() {
  const authRepository = mock<AuthRepository>();

  return {
    authRepository,
    authService: new AuthService(authRepository),
  };
}
