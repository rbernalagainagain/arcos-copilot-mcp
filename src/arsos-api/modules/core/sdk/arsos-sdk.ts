import { Client } from "./client";
import type { ArsosSdkOptions } from "./types/arsos-sdk-options";
import { RepositoryManager } from "./repository-manager/repository-manager";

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
  private constructor({ httpService }: ArsosSdkOptions) {
    if (!httpService) {
      throw new Error("HttpService is required to configure ArsosSdk");
    }

    this.client = new Client({
      httpService,
      repositoryManager: new RepositoryManager(),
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
