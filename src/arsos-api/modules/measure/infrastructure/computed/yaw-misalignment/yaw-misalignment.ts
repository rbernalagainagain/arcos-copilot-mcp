import { MeasureItemDto } from '../../measure-item-dto';
import { MeasureItem } from '@arsos/sdk';
import { Nullable } from '../../../../core/types/nullable';
import { isMeasureItemNumeric } from '../../is-measure-item-numeric';
import { getYawAngleItem } from '../yaw-angle/yaw-angle';

export type YawMisalignmentMeasureItem = MeasureItem<
  Nullable<number>,
  'yawMisalignment'
>;

export function yawMisalignmentReducer(
  dtos: MeasureItemDto[],
): YawMisalignmentMeasureItem | null {
  const nacelleDirectionDto = dtos?.find(
    (item) => item.measure === 'NacelleDirection',
  ) as MeasureItemDto<number> | undefined;

  const yawAngleDto = dtos?.find((item) => item.measure === 'YawAngle') as
    | MeasureItemDto<number>
    | undefined;

  const windDirectionDto = dtos?.find(
    (item) => item.measure === 'WindDirection',
  ) as MeasureItemDto<number> | undefined;

  const angleItem = getYawAngleItem(nacelleDirectionDto, yawAngleDto);
  const angle =
    angleItem && isMeasureItemNumeric(angleItem)
      ? Number(angleItem.value)
      : null;
  const windDirection = isMeasureItemNumeric(windDirectionDto)
    ? Number(windDirectionDto.value)
    : null;

  if (angle === null || windDirection === null || !angleItem) {
    return null;
  }

  const cosYaw = Math.cos((angle / 180) * Math.PI);
  const sinYaw = Math.sin((angle / 180) * Math.PI);
  const cosWind = Math.cos((windDirection / 180) * Math.PI);
  const sinWind = Math.sin((windDirection / 180) * Math.PI);
  const diff = Math.acos(cosYaw * cosWind + sinYaw * sinWind);

  return {
    ...angleItem,
    measure: 'yawMisalignment',
    value: Math.round(((diff * 180) / Math.PI) * 100) / 100,
  };
}
