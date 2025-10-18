import { ComputedMeasureName } from '../infrastructure/computed/computed-measure';
import { SimpleMeasureName } from './simple-measure-name';

export type MeasureName = SimpleMeasureName | ComputedMeasureName;
