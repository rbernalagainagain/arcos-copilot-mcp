import { isNumeric } from '../../../core/utils/is-numeric';
import { MeasureName } from './measure-name';

export interface MeasureItem<V = unknown, T extends MeasureName = MeasureName> {
  assetPath: string;
  value: V;
  q: number;
  ts: number | null;
  measure: T;
  progress: number;
}

export function getNumericValue(
  measureItem: MeasureItem | null,
): number | null {
  if (isNumeric(measureItem?.value)) {
    return Number(measureItem.value);
  }
  return null;
}
