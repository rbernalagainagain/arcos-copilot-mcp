import { MeasureItemDto } from '../../measure-item-dto';
import { MeasureItem } from '@arsos/sdk';
import { Nullable } from '../../../../core/types/nullable';
import { isMeasureItemNumeric } from '../../is-measure-item-numeric';

export type YawAngleMeasureItem = MeasureItem<Nullable<number>, 'yawAngle'>;

export function yawAngleReducer(
  dtos: MeasureItemDto[],
): YawAngleMeasureItem | null {
  const nacelleDirectionDto = dtos?.find(
    (item) => item.measure === 'NacelleDirection',
  ) as MeasureItemDto<number> | undefined;

  const yawAngleDto = dtos?.find((item) => item.measure === 'YawAngle') as
    | MeasureItemDto<number>
    | undefined;

  const angleItem = getYawAngleItem(nacelleDirectionDto, yawAngleDto);

  if (angleItem === null) {
    return null;
  }

  return {
    ...angleItem,
    measure: 'yawAngle',
  };
}

export function getYawAngleItem(
  nacelleDirectionItem: MeasureItemDto<number> | undefined,
  yawAngleItem: MeasureItemDto<number> | undefined,
): MeasureItemDto<number> | null {
  if (isMeasureItemNumeric(nacelleDirectionItem)) {
    return nacelleDirectionItem;
  }
  if (isMeasureItemNumeric(yawAngleItem)) {
    return yawAngleItem;
  }
  return null;
}
