import { MeasureItemDto } from '../measure-item-dto';

export class VoSetpointEnabledDtoMother {
  static dateNow = Date.now();

  static voSetpointEnabledMock(value = 1): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'VOSetpointEnabled',
      value,
    };
  }

  static voSetpointEnabledInvalidMock(): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'VOSetpointEnabled',
      value: 'not-a-number',
    };
  }
}
