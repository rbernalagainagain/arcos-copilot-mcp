import { MeasureName } from '@arsos/sdk';
import { SimpleMeasureName, SIMPLE_MEASURE_NAMES } from './simple-measure-name';

export function isMeasure(measure: string): measure is MeasureName {
  return SIMPLE_MEASURE_NAMES.includes(measure as SimpleMeasureName);
}
