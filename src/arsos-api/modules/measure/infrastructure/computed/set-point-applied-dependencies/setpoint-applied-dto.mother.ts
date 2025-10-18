import { MeasureItemDto } from '../../measure-item-dto';
import { AssetReference } from '../../../domain/asset-reference';

export class SetpointAppliedDtoMother {
  static dateNow = Date.now();

  static setpointReferenceMock(value = 120): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'SetpointReference',
      value: value,
    };
  }

  static setpointAppliedMock(value = 100): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'SetpointApplied',
      value: value,
    };
  }

  static setpointReceivedMock(value = 80): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'SetpointReceived',
      value: value,
    };
  }

  static setpointMotiveMock(value = 1): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'SetpointMotive',
      value: value,
    };
  }

  static activePowerMock(value = 90): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'ActivePower',
      value: value,
    };
  }

  static assetReferenceMock(setpointReference = 120): AssetReference {
    return {
      path: 'asset/path',
      name: 'Asset Name',
      id: 'asset-id',
      setpointReference,
    };
  }

  static setpointAppliedWithNullValuesMock(): MeasureItemDto {
    return {
      assetPath: undefined,
      ts: undefined,
      progress: undefined,
      q: undefined,
      measure: 'SetpointApplied',
      value: 100,
    };
  }
}
