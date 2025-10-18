import * as signalR from '@microsoft/signalr';
import { HttpTransportType } from '@microsoft/signalr';
import { SignalRGateway } from '../domain/signal-r-gateway';
import { TokenManager } from '../../sdk/storage/token-manager';
import { StoreDb } from '../../store/store.db';
import { Profile } from '../domain/profile';

export class SignalRClient implements SignalRGateway {
  private readonly RETRY_DELAY = 6_000;
  private connections = new Map<string, signalR.HubConnection>();

  constructor(
    private readonly tokenManager: TokenManager,
    private readonly storeDb: StoreDb,
  ) {}

  async connect(realtimeUrl: string, channel: string): Promise<void> {
    if (this.connections.has(channel)) {
      console.warn(`Already connected to SignalR hub: ${channel}`);
      return;
    }

    if (!this.tokenManager.hasToken('jwt_token')) {
      console.error('No token found to connect to SignalR');
      throw new Error('No token available');
    }

    const connection = new signalR.HubConnectionBuilder()
      .withUrl(`${realtimeUrl}/hubs/${channel}`, {
        transport: HttpTransportType.WebSockets,
        skipNegotiation: true,
        accessTokenFactory: () => this.tokenManager.getToken()!,
      })
      .withAutomaticReconnect({
        nextRetryDelayInMilliseconds: () => 5_000,
      })
      .configureLogging(signalR.LogLevel.None)
      .build();

    this.connections.set(channel, connection);

    try {
      await connection.start();
      this.subscribeToEvent(connection, 'Pub');
    } catch (error) {
      console.error(`Error connecting to SignalR hub: ${channel}`, error);
      throw error;
    }
  }

  async defineProfile(channel: string, profile: Profile): Promise<string> {
    const profileId = await this.invoke<string>(
      channel,
      'DefineProfile',
      profile,
    );

    if (profileId) {
      return profileId;
    } else {
      throw new Error(
        `Error invoking DefineProfile on SignalR hub: ${channel}`,
      );
    }
  }

  async invoke<T = void>(
    channel: string,
    method: string,
    ...args: unknown[]
  ): Promise<T> {
    const connection = this.connections.get(channel);

    if (
      !connection ||
      connection.state !== signalR.HubConnectionState.Connected
    ) {
      if (connection?.state === signalR.HubConnectionState.Connecting) {
        await new Promise((resolve) => setTimeout(resolve, this.RETRY_DELAY));
        return this.invoke(channel, method, ...args);
      }

      throw new Error(
        `Cannot invoke ${method}: Not connected to SignalR hub: ${channel}`,
      );
    }

    try {
      return connection.invoke<T>(method, ...args);
    } catch (error) {
      throw new Error(
        `Error invoking ${method} on SignalR hub: ${channel}, ${error}`,
      );
    }
  }

  private subscribeToEvent(
    connection: signalR.HubConnection,
    event: string,
  ): void {
    connection.on(event, (data) => this.storeDb.bulkPut('measureItems', data));
  }
}
