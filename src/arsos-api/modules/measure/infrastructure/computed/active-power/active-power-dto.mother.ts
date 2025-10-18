import { MeasureItemDto } from '../../measure-item-dto';

export class ActivePowerDtoMother {
  static dateNow = Date.now();

  static activePowerMock(value = 100): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'ActivePower',
      value: value.toString(),
    };
  }

  static setpointReceivedMock(value = 80): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'SetpointReceived',
      value: value.toString(),
    };
  }

  // Invalid value mocks
  static activePowerInvalidMock(): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'ActivePower',
      value: 'not-a-number',
    };
  }

  static setpointReceivedInvalidMock(): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'SetpointReceived',
      value: 'not-a-number',
    };
  }
}
