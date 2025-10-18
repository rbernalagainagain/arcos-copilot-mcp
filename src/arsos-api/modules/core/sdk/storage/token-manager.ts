import { jwtDecode } from 'jwt-decode';

import { DependencyContainer } from '../dependency-container';
import { Storage } from '../../types/storage';
import { JwtTokenPayload } from '../types/jwt-token';

/**
 * A manager for handling token storage and retrieval.
 * This class uses a dependency container to manage the underlying storage mechanism.
 */
export class TokenManager {
  private readonly dependencyContainer = DependencyContainer.getInstance();

  /**
   * Stores a token in the storage.
   *
   * @param token - The token to store.
   */
  setToken(token: string): void {
    this.getStorage().setItem('jwt_token', token);
  }

  /**
   * Stores a refresh token in the storage.
   *
   * @param refreshToken - The refresh token to store.
   */
  setRefreshToken(refreshToken: string): void {
    this.getStorage().setItem('refresh_token', refreshToken);
  }

  /**
   * Retrieves the access token from the storage.
   *
   * @returns The access token or null if not found.
   */
  getToken(): string | null {
    return this.getStorage().getItem('jwt_token');
  }

  decodeToken(): JwtTokenPayload | null {
    const token = this.getToken();
    if (!token) {
      return null;
    }
    try {
      return jwtDecode<JwtTokenPayload>(token);
    } catch (error) {
      console.debug(error);
      return null;
    }
  }

  /**
   * Retrieves the refresh token from the storage.
   *
   * @returns The refresh token or null if not found.
   */
  getRefreshToken(): string | null {
    return this.getStorage().getItem('refresh_token');
  }

  /**
   * Clears both access and refresh tokens from the storage.
   */
  clearTokens(): void {
    this.getStorage().removeItem('jwt_token');
    this.getStorage().removeItem('refresh_token');
  }

  /**
   * Checks if a token exists in the storage.
   *
   * @param type - The type of token to check ('jwt_token' or 'refresh_token').
   * @returns True if the token exists, otherwise false.
   */
  hasToken(type: 'jwt_token' | 'refresh_token'): boolean {
    return !!this.getStorage().getItem(type);
  }

  /**
   * Retrieves the storage instance from the dependency container.
   *
   * @throws {Error} If the 'storage' is not registered in the DependencyContainer.
   */
  private getStorage(): Storage {
    if (!this.dependencyContainer.has('storage')) {
      throw new Error('Storage is not registered in the DependencyContainer.');
    }
    return this.dependencyContainer.get<Storage>('storage');
  }
}
