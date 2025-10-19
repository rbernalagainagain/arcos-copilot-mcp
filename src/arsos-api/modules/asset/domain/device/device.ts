import type { DeviceType } from "./device-type";

type DeviceId = string;

export interface Device {
  id: DeviceId;
  name: string;
  label: string;
  type: DeviceType;
  createdTime: Date;
  tenantId: string;
  deviceProfileId: string;
  attributes:
    | Record<string, number | string | null | boolean | object>
    | undefined;
  identifier?: string;
  children: Device[];
}
