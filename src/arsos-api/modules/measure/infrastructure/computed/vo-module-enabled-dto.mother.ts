import { MeasureItemDto } from '../measure-item-dto';

export class VoModuleEnabledDtoMother {
  static dateNow = Date.now();

  static voModuleEnabledMock(value = 1): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'VOModuleEnabled',
      value,
    };
  }

  static voModuleEnabledInvalidMock(): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'VOModuleEnabled',
      value: 'not-a-number',
    };
  }
}
