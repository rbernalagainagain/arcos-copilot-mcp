import { isSetpointAppliedValid } from './is-setpoint-applied-valid';

describe('isSetpointAppliedValid', () => {
  it('should return false when reference is null', () => {
    const reference = null;
    const applied = 100;

    const result = isSetpointAppliedValid(reference, applied);

    expect(result).toBe(false);
  });

  it('should return false when reference is 0', () => {
    const reference = 0;
    const applied = 100;

    const result = isSetpointAppliedValid(reference, applied);

    expect(result).toBe(false);
  });

  it('should return true when applied is less than reference', () => {
    const reference = 100;
    const applied = 90;

    const result = isSetpointAppliedValid(reference, applied);

    expect(result).toBe(true);
  });

  it('should return false when applied is equal to reference', () => {
    const reference = 100;
    const applied = 100;

    const result = isSetpointAppliedValid(reference, applied);

    expect(result).toBe(false);
  });

  it('should return false when applied is greater than reference', () => {
    const reference = 100;
    const applied = 110;

    const result = isSetpointAppliedValid(reference, applied);

    expect(result).toBe(false);
  });
});
