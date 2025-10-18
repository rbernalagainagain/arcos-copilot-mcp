import { AuthRepository } from '../domain/auth.repository';

export class AuthService {
  constructor(private readonly authRepository: AuthRepository) {}

  login(username: string, password: string): Promise<void> {
    return this.authRepository.login(username, password);
  }

  refreshToken(): Promise<void> {
    return this.authRepository.refreshToken();
  }

  logout(): Promise<void> {
    return this.authRepository.logout();
  }
}
