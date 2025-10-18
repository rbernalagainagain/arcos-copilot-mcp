import { DeviceTypeEnum } from '../../core/types/device-type';
import { isGU } from './is-gu';

describe('isGU', () => {
  it('should return true for HydroTurbine device type', () => {
    const deviceType = DeviceTypeEnum.HydroTurbine;

    const result = isGU(deviceType);

    expect(result).toBe(true);
  });

  it('should return true for Inverter device type', () => {
    const deviceType = DeviceTypeEnum.Inverter;

    const result = isGU(deviceType);

    expect(result).toBe(true);
  });

  it('should return true for WindTurbine device type', () => {
    const deviceType = DeviceTypeEnum.WindTurbine;

    const result = isGU(deviceType);

    expect(result).toBe(true);
  });

  it('should return false for non-GU device types', () => {
    const nonGUDeviceTypes = [
      DeviceTypeEnum.PVSite,
      DeviceTypeEnum.WindSite,
      DeviceTypeEnum.HydroSite,
      DeviceTypeEnum.BioSite,
      DeviceTypeEnum.Meteo,
      DeviceTypeEnum.Meter,
      DeviceTypeEnum.Portfolio,
    ];

    nonGUDeviceTypes.forEach((deviceType) => {
      expect(isGU(deviceType)).toBe(false);
    });
  });
});
