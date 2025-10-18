import type { HttpService } from '../../types/http.service';
import { TokenManager } from '../../sdk/storage/token-manager';
import { AuthRepository } from '../domain/auth.repository';
import { Auth } from '../domain/auth';

export class AuthHttpRepository implements AuthRepository {
  private readonly apiUrl = '/api/arsos-api/auth';

  constructor(
    private readonly http: HttpService,
    private readonly tokenManager: TokenManager,
  ) {}

  async login(username: string, password: string): Promise<void> {
    const { token, user } = await this.http.post<Auth>(this.apiUrl, {
      user: username,
      pass: password,
    });

    if (!token || !user) {
      throw new Error('Invalid token response');
    }

    this.tokenManager.setToken(token);
  }

  async refreshToken(): Promise<void> {
    const { token } = await this.http.post<Auth>(`${this.apiUrl}/renew`, {});

    if (!token) {
      throw new Error('Invalid token response');
    }

    this.tokenManager.setToken(token);
    console.debug('Token refreshed successfully.');
  }

  async logout(): Promise<void> {
    this.tokenManager.clearTokens();
  }
}
