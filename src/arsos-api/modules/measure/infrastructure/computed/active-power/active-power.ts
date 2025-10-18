import { MeasureItemDto } from '../../measure-item-dto';
import { ActivePowerComposedMeasureItem } from '../../../domain/active-power/active-power-composed-measure-item';
import { replaceCommasWithDots } from '../../../../../core/utils/replace-commas-with-dots';
import { isMeasureItemNumeric } from '../../is-measure-item-numeric';

export const activePowerReducer = (
  dtos: MeasureItemDto[],
): ActivePowerComposedMeasureItem | null => {
  const dto = dtos?.find((item) => item.measure === 'ActivePower');

  const setPointReceivedDto = dtos?.find(
    (item) => item.measure === 'SetpointReceived',
  );

  if (
    !isMeasureItemNumeric(dto) ||
    !isMeasureItemNumeric(setPointReceivedDto)
  ) {
    return null;
  }

  // TODO need replaceCommasWithDots when mocking
  const activePower = replaceCommasWithDots(dto.value) as number;
  const setpointReceived = replaceCommasWithDots(
    setPointReceivedDto.value,
  ) as number;

  return {
    ...dto,
    measure: 'activePower',
    value: {
      activePower,
      setpointReceived,
      HMI_Status: 'available',
    },
  };
};
