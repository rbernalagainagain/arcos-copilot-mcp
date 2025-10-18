import { MeasureItemDto } from '../measure-item-dto';

import { Nullable } from '../../../core/types/nullable';
import { MeasureItem } from '@arsos/sdk';
import { isMeasureItemNumeric } from '../is-measure-item-numeric';

export type RatedPowerComposeMeasureItem = MeasureItem<
  Nullable<boolean>,
  'voModuleEnabled'
>;

export function voModuleEnabled(
  dtos: MeasureItemDto[],
): RatedPowerComposeMeasureItem | null {
  const dto = dtos?.find((item) => item.measure === 'VOModuleEnabled');
  if (!isMeasureItemNumeric(dto)) {
    return null;
  }
  return {
    assetPath: '',
    ts: null,
    progress: 0,
    q: 0,
    measure: 'voModuleEnabled',
    value: dto.value >= 1,
  };
}
