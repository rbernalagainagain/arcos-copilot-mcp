import { MeasureItemDto } from '../../measure-item-dto';
import { AssetReference } from '../../../domain/asset-reference';

export class SrapDtoMother {
  static dateNow = Date.now();

  static connectedWithDDMock(value = 1): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'ConnectedWithDD',
      value,
    };
  }

  static srapPreselectionRequestMock(value = 1): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'SRAP_PreselectionRequest',
      value,
    };
  }

  static srapFastCurtailmentRequestMock(value = 0): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'SRAP_FastCurtailmentRequest',
      value,
    };
  }

  static srapMediumCurtailmentRequestMock(value = 0): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'SRAP_MediumCurtailmentRequest',
      value,
    };
  }

  static srapSlowCurtailmentRequestMock(value = 0): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'SRAP_SlowCurtailmentRequest',
      value,
    };
  }

  static assetReferenceMock(): AssetReference {
    return {
      path: 'asset/path',
      name: 'Asset Name',
      id: 'asset-id',
    };
  }

  static connectedWithDDInvalidMock(): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'ConnectedWithDD',
      value: 'not-a-number',
    };
  }

  // Create a measure with a later timestamp for testing getLastTimestamp
  static measureWithLaterTimestampMock(): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow + 1000, // 1 second later
      progress: 0,
      q: 0,
      measure: 'SomeOtherMeasure',
      value: 0,
    };
  }
}
