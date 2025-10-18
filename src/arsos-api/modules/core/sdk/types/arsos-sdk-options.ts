import type { HttpService } from '@arsos/sdk';

import { RealtimeConfig } from './realtime-config';

export interface ArsosSdkOptions {
  httpService: HttpService;
  storage?: 'localStorage' | 'sessionStorage' | 'indexedDB';
  realtimeConfig?: RealtimeConfig;
}
