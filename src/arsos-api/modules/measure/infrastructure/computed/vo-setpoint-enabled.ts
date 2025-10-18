import { MeasureItemDto } from '../measure-item-dto';

import { Nullable } from '../../../core/types/nullable';
import { MeasureItem } from '@arsos/sdk';
import { isMeasureItemNumeric } from '../is-measure-item-numeric';

export type RatedPowerComposeMeasureItem = MeasureItem<
  Nullable<boolean>,
  'voSetpointEnabled'
>;

export function voSetpointEnabled(
  dtos: MeasureItemDto[],
): RatedPowerComposeMeasureItem | null {
  const dto = dtos?.find((item) => item.measure === 'VOSetpointEnabled');
  if (!isMeasureItemNumeric(dto)) {
    return null;
  }

  return {
    assetPath: '',
    ts: null,
    progress: 0,
    q: 0,
    measure: 'voSetpointEnabled',
    value: dto.value >= 1,
  };
}
