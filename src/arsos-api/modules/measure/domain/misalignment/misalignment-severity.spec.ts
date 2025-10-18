import { misalignmentSeverity } from './misalignment-severity';
import { MisalignmentSeverityLevel } from './misalignment-severity-level';

describe('misalignmentSeverity', () => {
  it('should return Success when value is less than 10', () => {
    const value = 5;

    const result = misalignmentSeverity(value);

    expect(result).toBe(MisalignmentSeverityLevel.Success);
  });

  it('should return Success when value is equal to 10', () => {
    const value = 10;

    const result = misalignmentSeverity(value);

    expect(result).toBe(MisalignmentSeverityLevel.Success);
  });
});

describe('Warning level', () => {
  it('should return Warning when value is greater than 10 and less than 30', () => {
    const value = 20;

    const result = misalignmentSeverity(value);

    expect(result).toBe(MisalignmentSeverityLevel.Warning);
  });

  it('should return Warning when value is equal to 30', () => {
    const value = 30;

    const result = misalignmentSeverity(value);

    expect(result).toBe(MisalignmentSeverityLevel.Warning);
  });

  it('should return Error when value is greater than 30', () => {
    const value = 31;

    const result = misalignmentSeverity(value);

    expect(result).toBe(MisalignmentSeverityLevel.Error);
  });

  it('should return Error for very large values', () => {
    const value = 1000;

    const result = misalignmentSeverity(value);

    expect(result).toBe(MisalignmentSeverityLevel.Error);
  });

  it('should return Success for zero', () => {
    const value = 0;

    const result = misalignmentSeverity(value);

    expect(result).toBe(MisalignmentSeverityLevel.Success);
  });

  it('should return Success for negative values', () => {
    const value = -5;

    const result = misalignmentSeverity(value);

    expect(result).toBe(MisalignmentSeverityLevel.Success);
  });
});
