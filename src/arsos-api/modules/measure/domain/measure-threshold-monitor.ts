import { MeasureName } from './measure-name';
import { MeasureItem } from './measure-item';
import { MeasureWithStaleThreshold } from './measure-with-stale-threshold';

type MeasureStaleThresholdMap<
  T extends MeasureName = MeasureWithStaleThreshold,
> = Record<T, number>;

const MEASURE_STALE_THRESHOLD_MAP: MeasureStaleThresholdMap = {
  ActivePower: 900,
  activePower: 900,
  CapacityFactor: 300,
  ReactivePower: 900,
  Irradiance: 10,
  WindSpeed: 10,
  TurbineFlow: 10,
  RiverFlow: 10,
} as const;

const MS = 1_000 as const;

export function hasThreshold(
  measureName: MeasureName,
): measureName is MeasureWithStaleThreshold {
  return measureName in MEASURE_STALE_THRESHOLD_MAP;
}

export function hasMeasureExpired(
  measure: MeasureItem,
  now = Date.now(),
): boolean {
  if (!hasThreshold(measure.measure)) {
    return false;
  }
  const t = MEASURE_STALE_THRESHOLD_MAP[measure.measure];
  return measure.ts != null && now > measure.ts + t * MS;
}
