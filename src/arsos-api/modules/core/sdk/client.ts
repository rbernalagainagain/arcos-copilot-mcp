import type { HttpService } from '@arsos/sdk';
import { RepositoryManager } from './repository-manager/repository-manager';
import { DependencyContainer } from './dependency-container';
import type { InstanceTypeFromKey } from './types/instance-type-from-key';
import { Storage } from '../types/storage';
import { TokenManager } from './storage/token-manager';
import { StoreDb } from '../store/store.db';
import { SignalRGateway } from '../realtime/domain/signal-r-gateway';
import { RealtimeConfig } from './types/realtime-config';
import { PublicWhitelist } from './repository-manager/clazz-map';

interface ClientOptions {
  httpService: HttpService;
  repositoryManager: RepositoryManager;
  storage: Storage;
  tokenManager: TokenManager;
  storeDb: StoreDb;
  realtimeConfig?: RealtimeConfig;
}

/**
 * Provides a client interface for accessing repositories managed by the `RepositoryManager`.
 * It ensures that required dependencies like `HttpService` are registered in the `DependencyContainer`.
 */
export class Client {
  private readonly _repositoryManager: RepositoryManager;

  constructor(clientOptions: ClientOptions) {
    const container = DependencyContainer.getInstance();
    if (!container.has('httpService')) {
      container.register('httpService', clientOptions.httpService);
    }

    container.register('storage', clientOptions.storage);
    container.register('storeDb', clientOptions.storeDb);
    container.register('tokenManager', clientOptions.tokenManager);

    this._repositoryManager = clientOptions.repositoryManager;

    if (clientOptions.realtimeConfig) {
      clientOptions.realtimeConfig.autoConnectChannels.forEach((channel) => {
        this.channel('signalRGateway').connect(
          clientOptions.realtimeConfig!.connectionString,
          channel,
        );
      });
    }
  }

  from<K extends PublicWhitelist>(key: K): InstanceTypeFromKey<K> {
    return this._repositoryManager.get(key);
  }

  channel(channel: 'signalRGateway'): SignalRGateway {
    return this._repositoryManager.get(channel);
  }

  storage(): Storage {
    return DependencyContainer.getInstance().get<Storage>('storage');
  }

  jwt(): TokenManager {
    return DependencyContainer.getInstance().get<TokenManager>('tokenManager');
  }
}
