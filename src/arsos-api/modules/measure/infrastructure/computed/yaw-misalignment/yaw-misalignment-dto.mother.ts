import { MeasureItemDto } from '../../measure-item-dto';

export class YawMisalignmentDtoMother {
  static dateNow = Date.now();

  static nacelleDirectionMock(value = 180): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'NacelleDirection',
      value: value,
    };
  }

  static yawAngleMock(value = 90): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'YawAngle',
      value: value,
    };
  }

  static windDirectionMock(value = 270): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'WindDirection',
      value: value,
    };
  }

  static nacelleDirectionInvalidMock(): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'NacelleDirection',
      value: 'not-a-number',
    };
  }

  static yawAngleInvalidMock(): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'YawAngle',
      value: 'not-a-number',
    };
  }

  static windDirectionInvalidMock(): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'WindDirection',
      value: 'not-a-number',
    };
  }
}
