import { MeasureItemDto } from '../../measure-item-dto';
import { AssetReference } from '../../../domain/asset-reference';
import { DeviceTypeEnum } from '../../../../core/types/device-type';

export class ResourceDtoMother {
  static dateNow = Date.now();

  // Asset reference mocks for different device types
  static pvSiteAssetReference(): AssetReference {
    return {
      path: 'path/to/pv-site',
      name: 'PV Site',
      type: DeviceTypeEnum.PVSite,
    };
  }

  static tSolarSiteAssetReference(): AssetReference {
    return {
      path: 'path/to/tsolar-site',
      name: 'TSolar Site',
      type: DeviceTypeEnum.TSolarSite,
    };
  }

  static inverterAssetReference(): AssetReference {
    return {
      path: 'path/to/inverter',
      name: 'Inverter',
      type: DeviceTypeEnum.Inverter,
    };
  }

  static windSiteAssetReference(): AssetReference {
    return {
      path: 'path/to/wind-site',
      name: 'Wind Site',
      type: DeviceTypeEnum.WindSite,
    };
  }

  static windTurbineAssetReference(): AssetReference {
    return {
      path: 'path/to/wind-turbine',
      name: 'Wind Turbine',
      type: DeviceTypeEnum.WindTurbine,
    };
  }

  static hydroSiteAssetReference(): AssetReference {
    return {
      path: 'path/to/hydro-site',
      name: 'Hydro Site',
      type: DeviceTypeEnum.HydroSite,
    };
  }

  static hydroTurbineAssetReference(): AssetReference {
    return {
      path: 'path/to/hydro-turbine',
      name: 'Hydro Turbine',
      type: DeviceTypeEnum.HydroTurbine,
    };
  }

  static unsupportedAssetReference(): AssetReference {
    return {
      path: 'path/to/unsupported',
      name: 'Unsupported Asset',
      type: DeviceTypeEnum.Analyzer,
    };
  }

  // Measure item mocks
  static irradianceMock(value = 800): MeasureItemDto {
    return {
      assetPath: 'path/to/pv-site',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'Irradiance',
      value: value.toString(),
    };
  }

  static windSpeedMock(value = 15): MeasureItemDto {
    return {
      assetPath: 'path/to/wind-site',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'WindSpeed',
      value: value.toString(),
    };
  }

  static riverFlowMock(value = 500): MeasureItemDto {
    return {
      assetPath: 'path/to/hydro-site',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'RiverFlow',
      value: value.toString(),
    };
  }

  static turbineFlowMock(value = 300): MeasureItemDto {
    return {
      assetPath: 'path/to/hydro-turbine',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'TurbineFlow',
      value: value.toString(),
    };
  }

  // Invalid value mocks
  static irradianceInvalidMock(): MeasureItemDto {
    return {
      assetPath: 'path/to/pv-site',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'Irradiance',
      value: 'not-a-number',
    };
  }

  // Mock with comma as decimal separator
  static irradianceWithCommaMock(value = 800.5): MeasureItemDto {
    return {
      assetPath: 'path/to/pv-site',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'Irradiance',
      value: value.toString().replace('.', ','),
    };
  }
}
