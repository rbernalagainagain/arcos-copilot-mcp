import type { DeviceType } from './device/device-type';
import { DeviceTypeEnum } from '../../core/types/device-type';

export function isGU(type: DeviceType): boolean {
  return (
    type === DeviceTypeEnum.HydroTurbine ||
    type === DeviceTypeEnum.Inverter ||
    type === DeviceTypeEnum.WindTurbine
  );
}
