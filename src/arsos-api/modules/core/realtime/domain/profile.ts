import { DeviceType } from '../../../asset/domain/device/device-type';
import { MeasureName } from '@arsos/sdk';

export interface Profile {
  description?: string;
  assetType: DeviceType;
  measures?: readonly MeasureName[];
  assetPaths?: string[];
}
