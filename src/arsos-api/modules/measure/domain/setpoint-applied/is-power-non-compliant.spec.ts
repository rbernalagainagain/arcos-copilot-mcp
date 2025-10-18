import { isPowerNonCompliant } from './is-power-non-compliant';

describe('isPowerNonCompliant', () => {
  it('should return true when all conditions are met', () => {
    const params = {
      setpointMotive: 100,
      activePower: 150,
      setpointReceived: 120
    };

    const result = isPowerNonCompliant(params);

    expect(result).toBe(true);
  });

  it('should return false when setpointMotive is null', () => {
    const params = {
      setpointMotive: null,
      activePower: 150,
      setpointReceived: 120
    };

    const result = isPowerNonCompliant(params);

    expect(result).toBe(false);
  });

  it('should return false when setpointMotive is 0', () => {
    const params = {
      setpointMotive: 0,
      activePower: 150,
      setpointReceived: 120
    };

    const result = isPowerNonCompliant(params);

    expect(result).toBe(false);
  });

  it('should return false when activePower is null', () => {
    const params = {
      setpointMotive: 100,
      activePower: null,
      setpointReceived: 120
    };

    const result = isPowerNonCompliant(params);

    expect(result).toBe(false);
  });

  it('should return false when setpointReceived is null', () => {
    const params = {
      setpointMotive: 100,
      activePower: 150,
      setpointReceived: null
    };

    const result = isPowerNonCompliant(params);

    expect(result).toBe(false);
  });

  it('should return false when activePower is equal to setpointReceived', () => {
    const params = {
      setpointMotive: 100,
      activePower: 120,
      setpointReceived: 120
    };

    const result = isPowerNonCompliant(params);

    expect(result).toBe(false);
  });

  it('should return false when activePower is less than setpointReceived', () => {
    const params = {
      setpointMotive: 100,
      activePower: 100,
      setpointReceived: 120
    };

    const result = isPowerNonCompliant(params);

    expect(result).toBe(false);
  });
});
