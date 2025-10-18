import { MeasureItemDto } from './measure-item-dto';
import { isString } from '../../../core/utils/string/is-string';

export function IsMeasureItemString(
  item: MeasureItemDto | undefined,
): item is MeasureItemDto<string> {
  return !!item && isString(item.value);
}
