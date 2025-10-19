import type { DeviceDto } from './device/device-dto';

export interface PortfolioDto {
  tenant: {
    id: string;
    name: string;
  };
  devices: DeviceDto[];
  relations: {
    from: {
      entityType: number;
      id: string;
    };
    to: {
      entityType: number;
      id: string;
    };
    type: string;
    typeGroup: number;
    additionalInfo?: Record<string, unknown> | null;
  }[];
  hash: number;
}
