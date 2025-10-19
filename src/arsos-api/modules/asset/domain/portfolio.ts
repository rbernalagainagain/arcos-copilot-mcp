import type { Device } from './device/device';

export interface Portfolio {
  tenant: {
    id: string;
    name: string;
  };
  devices: Device[];
  hash: number;
}
