import { MeasureItemDto } from '../../measure-item-dto';

export class SetpointReceivedDtoMother {
  static dateNow = Date.now();

  static setpointReceivedMock(value = 100): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'SetpointReceived',
      value: value.toString(),
    };
  }

  static setpointMotiveMock(value = 80): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'SetpointMotive',
      value: value.toString(),
    };
  }

  static setpointAppliedMock(value = 90): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'SetpointApplied',
      value: value.toString(),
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

  static setpointMotiveInvalidMock(): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'SetpointMotive',
      value: 'not-a-number',
    };
  }

  static setpointAppliedInvalidMock(): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'SetpointApplied',
      value: 'not-a-number',
    };
  }
}
