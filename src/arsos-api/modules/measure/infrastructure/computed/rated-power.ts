import { MeasureItemDto } from '../measure-item-dto';
import { AssetReference } from '../../domain/asset-reference';

import { Nullable } from '../../../core/types/nullable';
import { MeasureItem } from '@arsos/sdk';

export type RatedPowerComposeMeasureItem = MeasureItem<
  Nullable<number>,
  'ratedPower'
>;

export function ratedPower(
  _dtos: MeasureItemDto[],
  asset?: AssetReference,
): RatedPowerComposeMeasureItem | null {
  if (asset?.ratedPower === undefined || asset?.ratedPower === null) {
    return null;
  }

  return {
    assetPath: '',
    ts: null,
    progress: 0,
    q: 0,
    measure: 'ratedPower',
    value: asset.ratedPower,
  };
}
