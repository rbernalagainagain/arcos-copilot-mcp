import { MeasureItemDtoMother } from '../infrastructure/measure-item-dto.mother';
import { MeasureItem } from './measure-item';
import { MeasureName } from './measure-name';
import { hasMeasureExpired, hasThreshold } from './measure-threshold-monitor';
import { MeasureWithStaleThreshold } from './measure-with-stale-threshold';

const now = 1609459200000; // 2021-01-01T00:00:00.000Z

describe('MeasureThresholdMonitor', () => {
  it('should return true when measure has a threshold', () => {
    const measureWithThreshold: MeasureWithStaleThreshold = 'ActivePower';

    const result = hasThreshold(measureWithThreshold);

    expect(result).toBe(true);
  });

  it('should return false when measure does not have a threshold', () => {
    const measureWithoutThreshold = 'NonExistentMeasure' as MeasureName;

    const result = hasThreshold(measureWithoutThreshold);

    expect(result).toBe(false);
  });

  it('should return true when measure is stale', () => {
    const measure = setup(
      'ActivePower',
      now - 901 * 1000, // 901 seconds ago (threshold is 900 seconds)
    );

    const result = hasMeasureExpired(measure, now);

    expect(result).toBe(true);
  });

  it('should return false when measure is not stale', () => {
    const measure = setup(
      'ActivePower',
      now - 899 * 1000, // 899 seconds ago (threshold is 900 seconds)
    );

    const result = hasMeasureExpired(measure, now);

    expect(result).toBe(false);
  });

  it('should return false when measure is exactly at the threshold', () => {
    const measure = setup(
      'ActivePower',
      now - 900 * 1000, // 900 seconds ago (threshold is 900 seconds)
    );

    const result = hasMeasureExpired(measure, now);

    expect(result).toBe(false);
  });

  it('should return false when measure does not have a threshold', () => {
    const measure = setup(
      'NonExistentMeasure' as MeasureName,
      now - 901 * 1000,
    );

    const result = hasMeasureExpired(measure, now);

    expect(result).toBe(false);
  });

  it('should return false when measure timestamp is null', () => {
    const measure = setup('ActivePower', null);

    const result = hasMeasureExpired(measure, now);

    expect(result).toBe(false);
  });

  it('should use current time when now parameter is not provided', () => {
    const currentTime = Date.now();

    const measure = setup(
      'ActivePower',
      currentTime - 901 * 1000, // 901 seconds ago (threshold is 900 seconds)
    );

    const originalDateNow = Date.now;
    Date.now = jest.fn(() => currentTime);

    const result = hasMeasureExpired(measure);

    expect(result).toBe(true);

    Date.now = originalDateNow;
  });
});

function setup(measure: MeasureName, timestamp: number | null): MeasureItem {
  return {
    ...MeasureItemDtoMother.validNumericMock(),
    measure,
    ts: timestamp,
  };
}
