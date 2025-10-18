import { calculatePowerStatus } from './calculate-power-status';

describe('calculatePowerStatus', () => {
  it('should return over10% when activePower exceeds 110% of setpoint', () => {
    const activePower = 120;
    const setPoint = 100;

    const result = calculatePowerStatus(activePower, setPoint, '');

    expect(result).toBe('over10%');
  });

  it('should return over5% when activePower exceeds 105% but not 110% of setpoint', () => {
    const activePower = 108;
    const setPoint = 100;

    const result = calculatePowerStatus(activePower, setPoint, '');

    expect(result).toBe('over5%');
  });

  it('should return default when activePower is exactly 105% of setpoint', () => {
    const activePower = 105;
    const setPoint = 100;

    const result = calculatePowerStatus(activePower, setPoint, '');

    expect(result).toBe('default');
  });

  it('should return over5% at exactly 110% of setpoint (strict > thresholds)', () => {
    const activePower = 110;
    const setPoint = 100;

    const result = calculatePowerStatus(activePower, setPoint, '');

    expect(result).toBe('over5%');
  });

  it('should return default when activePower is less than or equal to setpoint', () => {
    const activePower = 100;
    const setPoint = 100;

    const result = calculatePowerStatus(activePower, setPoint, '');

    expect(result).toBe('default');
  });

  it('should handle zero setpoint and return over10% when activePower > 0', () => {
    const activePower = 10;
    const setPoint = 0;

    const result = calculatePowerStatus(activePower, setPoint, '');

    expect(result).toBe('over10%');
  });

  it('should return default for negative activePower with positive setpoint', () => {
    const activePower = -50;
    const setPoint = 100;

    const result = calculatePowerStatus(activePower, setPoint, '');

    expect(result).toBe('default');
  });

  it('should return nonCompliant when hmiStatus contains nonCompliant and activePower > setpoint', () => {
    const activePower = 150;
    const setPoint = 100;

    const result = calculatePowerStatus(activePower, setPoint, 'nonCompliant');

    expect(result).toBe('nonCompliant');
  });
});
