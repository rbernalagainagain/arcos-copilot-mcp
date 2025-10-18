import { Client } from './client';
import type { ArsosSdkOptions } from './types/arsos-sdk-options';
import { RepositoryManager } from './repository-manager/repository-manager';
import { LocalStorage } from './storage/local-storage';
import { TokenManager } from './storage/token-manager';
import { StoreDb } from '../store/store.db';

/**
 * Represents the Arsos SDK for interacting with its services.
 * This class provides a centralized client interface for accessing repositories and managing dependencies.
 */
export class ArsosSdk {
  /**
   * The main client for accessing services and repositories.
   */
  client: Client;

  /**
   * Private constructor to initialize the SDK.
   * Use the static `configure` method to create and configure an instance.
   *
   * @param options - Options required to initialize the SDK, including the HTTP service.
   */
  private constructor({
    httpService,
    storage,
    realtimeConfig,
  }: ArsosSdkOptions) {
    if (!httpService) {
      throw new Error('HttpService is required to configure ArsosSdk');
    }

    if (storage && storage !== 'localStorage' && storage !== 'sessionStorage') {
      throw new Error(
        `Invalid storage option provided: ${storage}. Use 'localStorage' or 'sessionStorage'.`,
      );
    }

    this.client = new Client({
      httpService,
      repositoryManager: new RepositoryManager(),
      storage: new LocalStorage(
        storage === 'localStorage' ? localStorage : sessionStorage,
      ),
      tokenManager: new TokenManager(),
      storeDb: new StoreDb(),
      realtimeConfig,
    });
  }

  /**
   * Configures the SDK with the necessary options.
   *
   * Example:
   * ```typescript
   * const sdk = ArsosSdk.configure({
   *   httpService: new HttpService(),
   *   storage: 'localStorage',
   *
   * });
   * ```
   *
   * @param options - Configuration options including the HTTP service and optional storage.
   * @returns A configured instance of the Arsos SDK.
   * @throws An error if the required `httpService` is not provided.
   */
  static configure(options: ArsosSdkOptions): ArsosSdk {
    return new this(options);
  }
}
