export interface SignalRGateway {
  connect(realtimeUrl: string, channel: string): Promise<void>;
  invoke<T>(channel: string, method: string, ...args: unknown[]): Promise<T>;
}
