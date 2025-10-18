import { MeasureItemDto } from './measure-item-dto';
import { isNumeric } from '../../../core/utils/is-numeric';

export function isMeasureItemNumeric(
  item: MeasureItemDto | undefined,
): item is MeasureItemDto<number> {
  return !!item && isNumeric(item.value);
}
