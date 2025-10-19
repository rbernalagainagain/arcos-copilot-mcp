import { DeviceTypeEnum } from '../../core/types/device-type';
import type { DeviceType } from './device/device-type';

export function isSite(type: DeviceType): boolean {
  return (
    type === DeviceTypeEnum.BioSite ||
    type === DeviceTypeEnum.CogenerationSite ||
    type === DeviceTypeEnum.HydroSite ||
    type === DeviceTypeEnum.GenericSite ||
    type === DeviceTypeEnum.PVSite ||
    type === DeviceTypeEnum.TSolarSite ||
    type === DeviceTypeEnum.WindSite ||
    type === DeviceTypeEnum.BatterySite
  );
}
