export interface RealtimeConfig {
  connectionString: string;
  autoConnectChannels: ('scada' | 'commandbasedrt')[];
}
