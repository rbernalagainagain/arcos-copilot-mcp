import type { HttpService } from '../types/http.service';
import { mock } from 'jest-mock-extended';
import { Client } from './client';
import { RepositoryManager } from './repository-manager/repository-manager';
import { DependencyContainer } from './dependency-container';
import { TokenManager } from './storage/token-manager';
import { Storage } from '../types/storage';
import { StoreDb } from '../store/store.db';
import { SignalRService } from '../realtime/application/signal-r.usecase';
import { RealtimeConfig } from './types/realtime-config';

describe('Client', () => {
  it('should register HttpService in DependencyContainer if not already registered', () => {
    const {
      httpService,
      repositoryManager,
      registerSpy,
      storage,
      tokenManager,
      storeDb,
    } = setup();

    new Client({
      httpService,
      repositoryManager,
      storage,
      tokenManager,
      storeDb,
    });

    expect(registerSpy).toHaveBeenCalledWith('httpService', httpService);
  });

  it("should return the repository from RepositoryManager when calling 'from'", () => {
    const { httpService, repositoryManager, storage, tokenManager, storeDb } =
      setup();
    const mockRepository = { foo: 'bar' };
    repositoryManager.get.mockReturnValue(mockRepository);

    const actual = new Client({
      httpService,
      repositoryManager,
      storage,
      tokenManager,
      storeDb,
    });

    expect(actual.from('measure')).toBe(mockRepository);
    expect(repositoryManager.get).toHaveBeenCalledWith('measure');
  });

  it('should register the StoreDb in the DependencyContainer ', () => {
    const {
      httpService,
      repositoryManager,
      registerSpy,
      storage,
      tokenManager,
      storeDb,
    } = setup();

    new Client({
      httpService,
      repositoryManager,
      storage,
      tokenManager,
      storeDb,
    });

    expect(registerSpy).toHaveBeenCalledWith('storeDb', storeDb);
  });

  it('should return the SignalRService from RepositoryManager when calling channel', () => {
    const {
      httpService,
      repositoryManager,
      storage,
      tokenManager,
      storeDb,
      signalRService,
    } = setup();

    repositoryManager.get.mockReturnValue(signalRService);

    const actual = new Client({
      httpService,
      repositoryManager,
      storage,
      tokenManager,
      storeDb,
    });

    expect(actual.channel('signalRGateway')).toBe(signalRService);
    expect(repositoryManager.get).toHaveBeenCalledWith('signalRGateway');
  });

  it('should register the storage in the DependencyContainer ', () => {
    const {
      httpService,
      repositoryManager,
      registerSpy,
      storage,
      tokenManager,
      storeDb,
    } = setup();

    new Client({
      httpService,
      repositoryManager,
      storage,
      tokenManager,
      storeDb,
    });

    expect(registerSpy).toHaveBeenCalledWith('storage', storage);
  });

  it('should return the storage when calling storage', () => {
    const { httpService, repositoryManager, storage, tokenManager, storeDb } =
      setup();

    const client = new Client({
      httpService,
      repositoryManager,
      storage,
      tokenManager,
      storeDb,
    });

    expect(client.storage()).toBe(storage);
  });

  it('should register the TokenManager in the DependencyContainer if storage is provided', () => {
    const {
      httpService,
      repositoryManager,
      registerSpy,
      storage,
      tokenManager,
      storeDb,
    } = setup();

    new Client({
      httpService,
      repositoryManager,
      storage,
      tokenManager,
      storeDb,
    });

    expect(registerSpy).toHaveBeenCalledWith('tokenManager', tokenManager);
  });

  it('should return the TokenManager when calling jwt', () => {
    const { httpService, repositoryManager, storage, tokenManager, storeDb } =
      setup();

    const client = new Client({
      storeDb,
      httpService,
      repositoryManager,
      storage,
      tokenManager,
    });

    expect(client.jwt()).toBe(tokenManager);
  });

  it('should auto-connect to realtime channels when realtimeConfig is provided', async () => {
    const { httpService, repositoryManager, storage, tokenManager, storeDb } =
      setup();

    const gateway = {
      connect: jest.fn().mockResolvedValue(undefined),
    } as unknown as { connect: (url: string, ch: string) => Promise<void> };

    repositoryManager.get.mockReturnValue(gateway);

    const realtimeConfig: RealtimeConfig = {
      connectionString: 'wss://realtime.local/hub',
      autoConnectChannels: ['scada', 'commandbasedrt'],
    };

    new Client({
      httpService,
      repositoryManager,
      storage,
      tokenManager,
      storeDb,
      realtimeConfig,
    });

    expect(repositoryManager.get).toHaveBeenCalledWith('signalRGateway');
    expect(gateway.connect).toHaveBeenCalledTimes(2);
    expect(gateway.connect).toHaveBeenNthCalledWith(
      1,
      'wss://realtime.local/hub',
      'scada',
    );
    expect(gateway.connect).toHaveBeenNthCalledWith(
      2,
      'wss://realtime.local/hub',
      'commandbasedrt',
    );
  });
});

function setup() {
  DependencyContainer.reset();

  const httpService = mock<HttpService>();
  const repositoryManager = mock<RepositoryManager>();
  const tokenManager = mock<TokenManager>();
  const storeDb = mock<StoreDb>();
  const container = DependencyContainer.getInstance();
  const signalRService = mock<SignalRService>();
  const storage = mock<Storage>();
  const registerSpy = jest.spyOn(container, 'register');

  return {
    httpService,
    repositoryManager,
    container,
    storage,
    registerSpy,
    tokenManager,
    storeDb,
    signalRService,
  };
}
