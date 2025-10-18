import { MeasureItemDto } from '../../measure-item-dto';
import { SetpointReceivedMeasureItem } from '../../../domain/computed/set-point-received-measure-item';
import { isMeasureItemNumeric } from '../../is-measure-item-numeric';

export const setpointReceivedReducer = (
  dtos: MeasureItemDto[],
): SetpointReceivedMeasureItem | null => {
  const dto = dtos?.find((item) => item.measure === 'SetpointReceived');

  const setPointMotiveDto = dtos?.find(
    (item) => item.measure === 'SetpointMotive',
  );
  const setPointAppliedDto = dtos?.find(
    (item) => item.measure === 'SetpointApplied',
  );

  if (!isMeasureItemNumeric(dto)) {
    return null;
  }

  return {
    ...dto,
    measure: 'setpointReceived',
    value: {
      setpointReceived: dto,
      setpointMotive: setPointMotiveDto,
      setpointApplied: setPointAppliedDto,
    },
  };
};
