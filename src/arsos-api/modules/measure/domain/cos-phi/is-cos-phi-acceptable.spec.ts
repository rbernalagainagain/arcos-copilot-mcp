import { isCosPhiAcceptable } from './is-cos-phi-acceptable';

describe('isCosPhiAcceptable', () => {
  it('should return true when value is less than -0.981', () => {
    const value = -0.99;
    const bottom = null;
    const top = null;

    const result = isCosPhiAcceptable(value, bottom, top);

    expect(result).toBe(true);
  });

  it('should return false when value is equal to -0.981', () => {
    const value = -0.981;
    const bottom = null;
    const top = null;

    const result = isCosPhiAcceptable(value, bottom, top);

    expect(result).toBe(false);
  });

  it('should return false when value is greater than -0.981', () => {
    const value = -0.98;
    const bottom = null;
    const top = null;

    const result = isCosPhiAcceptable(value, bottom, top);

    expect(result).toBe(false);
  });

  it('should return true when value is between bottom and top', () => {
    const value = 0.5;
    const bottom = 0.4;
    const top = 0.6;

    const result = isCosPhiAcceptable(value, bottom, top);

    expect(result).toBe(true);
  });

  it('should return false when value is equal to bottom', () => {
    const value = 0.4;
    const bottom = 0.4;
    const top = 0.6;

    const result = isCosPhiAcceptable(value, bottom, top);

    expect(result).toBe(false);
  });

  it('should return false when value is equal to top', () => {
    const value = 0.6;
    const bottom = 0.4;
    const top = 0.6;

    const result = isCosPhiAcceptable(value, bottom, top);

    expect(result).toBe(false);
  });

  it('should return false when value is less than bottom', () => {
    const value = 0.3;
    const bottom = 0.4;
    const top = 0.6;

    const result = isCosPhiAcceptable(value, bottom, top);

    expect(result).toBe(false);
  });

  it('should return false when value is greater than top', () => {
    const value = 0.7;
    const bottom = 0.4;
    const top = 0.6;

    const result = isCosPhiAcceptable(value, bottom, top);

    expect(result).toBe(false);
  });
});

describe('when only one of bottom or top is null', () => {
  it('should use default behavior when bottom is null', () => {
    const value = -0.99;
    const bottom = null;
    const top = 0.6;

    const result = isCosPhiAcceptable(value, bottom, top);

    expect(result).toBe(true);
  });

  it('should use default behavior when top is null', () => {
    const value = -0.99;
    const bottom = 0.4;
    const top = null;

    const result = isCosPhiAcceptable(value, bottom, top);

    expect(result).toBe(true);
  });
});
