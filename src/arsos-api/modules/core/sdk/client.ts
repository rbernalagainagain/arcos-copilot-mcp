import { RepositoryManager } from "./repository-manager/repository-manager";
import { DependencyContainer } from "./dependency-container";
import type { InstanceTypeFromKey } from "./types/instance-type-from-key";
import type { PublicWhitelist } from "./repository-manager/clazz-map";
import type { HttpService } from "../types/http.service";

interface ClientOptions {
  httpService: HttpService;
  repositoryManager: RepositoryManager;
}

/**
 * Provides a client interface for accessing repositories managed by the `RepositoryManager`.
 * It ensures that required dependencies like `HttpService` are registered in the `DependencyContainer`.
 */
export class Client {
  private readonly _repositoryManager: RepositoryManager;

  constructor(clientOptions: ClientOptions) {
    const container = DependencyContainer.getInstance();
    if (!container.has("httpService")) {
      container.register("httpService", clientOptions.httpService);
    }

    this._repositoryManager = clientOptions.repositoryManager;
  }

  from<K extends PublicWhitelist>(key: K): InstanceTypeFromKey<K> {
    return this._repositoryManager.get(key);
  }
}
