import { MeasureItem } from './measure-item';
import {
  isComputedMeasure,
  reduceComputedMeasure,
} from '../infrastructure/computed/computed-measure';
import { MeasureItemDto } from '../infrastructure/measure-item-dto';
import { AssetReference } from './asset-reference';
import { MeasureName } from './measure-name';

export function reduceMeasure(
  measure: MeasureName,
  dtos: MeasureItemDto[],
  assetReference?: AssetReference,
): MeasureItem | null {
  if (!isComputedMeasure(measure)) {
    //TODO - Implement this adapter
    return dtos[0] as MeasureItem;
  }
  return reduceComputedMeasure(measure, dtos, assetReference);
}
