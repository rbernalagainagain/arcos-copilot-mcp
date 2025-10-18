import { IsMeasureItemString } from './is-measure-item-string';
import { MeasureItemDtoMother } from './measure-item-dto.mother';

describe('IsMeasureItemString', () => {
  it('should return true for a measure item with a non-numeric string value', () => {
    const item = MeasureItemDtoMother.invalidStringMock();
    const result = IsMeasureItemString(item);
    expect(result).toBe(true);
  });

  it('should return true for a measure item with a string numeric value', () => {
    const item = MeasureItemDtoMother.validStringNumericMock();
    const result = IsMeasureItemString(item);
    expect(result).toBe(true);
  });

  it('should return true for a measure item with a string decimal value', () => {
    const item = MeasureItemDtoMother.validStringDecimalMock();
    const result = IsMeasureItemString(item);
    expect(result).toBe(true);
  });

  it('should return false for undefined', () => {
    const result = IsMeasureItemString(undefined);
    expect(result).toBe(false);
  });

  it('should return false for a measure item with a numeric value', () => {
    const item = MeasureItemDtoMother.validNumericMock();
    const result = IsMeasureItemString(item);
    expect(result).toBe(false);
  });

  it('should return false for a measure item with a decimal value', () => {
    const item = MeasureItemDtoMother.validDecimalMock();
    const result = IsMeasureItemString(item);
    expect(result).toBe(false);
  });

  it('should return false for a measure item with a boolean value', () => {
    const item = MeasureItemDtoMother.invalidBooleanMock();
    const result = IsMeasureItemString(item);
    expect(result).toBe(false);
  });

  it('should return false for a measure item with an array value', () => {
    const item = MeasureItemDtoMother.invalidArrayMock();
    const result = IsMeasureItemString(item);
    expect(result).toBe(false);
  });

  it('should return false for a measure item with a null value', () => {
    const item = MeasureItemDtoMother.invalidNullMock();
    const result = IsMeasureItemString(item);
    expect(result).toBe(false);
  });

  it('should return false for a measure item with an empty string value', () => {
    const item = MeasureItemDtoMother.invalidEmptyStringMock();
    const result = IsMeasureItemString(item);
    expect(result).toBe(false);
  });
});
