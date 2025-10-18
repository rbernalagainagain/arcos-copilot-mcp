import { MeasureItemDto } from './measure-item-dto';

export class MeasureItemDtoMother {
  static dateNow = Date.now();

  static validNumericMock(value = 100): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'TestMeasure',
      value: value,
    };
  }

  static validStringNumericMock(value = '100'): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'TestMeasure',
      value: value,
    };
  }

  static validDecimalMock(value = 100.5): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'TestMeasure',
      value: value,
    };
  }

  static validStringDecimalMock(value = '100.5'): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'TestMeasure',
      value: value,
    };
  }

  static invalidStringMock(): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'TestMeasure',
      value: 'not-a-number',
    };
  }

  static invalidBooleanMock(): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'TestMeasure',
      value: true,
    };
  }

  static invalidArrayMock(): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'TestMeasure',
      value: [1, 2, 3],
    };
  }

  static invalidNullMock(): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'TestMeasure',
      value: null,
    };
  }

  static invalidEmptyStringMock(): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'TestMeasure',
      value: '',
    };
  }
}
