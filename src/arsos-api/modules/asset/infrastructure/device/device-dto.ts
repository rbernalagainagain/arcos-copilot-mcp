export interface DeviceDto {
  id: string;
  name: string;
  label: string;
  type: string;
  createdTime: string;
  tenantId: string;
  customerId?: string;
  deviceProfileId: string;
  attributes:
    | Record<string, number | string | null | boolean | object>
    | undefined;
}
