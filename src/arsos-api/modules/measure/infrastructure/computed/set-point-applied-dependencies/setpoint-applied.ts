import { MeasureItemDto } from '../../measure-item-dto';
import { SetpointAppliedMeasureItem } from '../../../domain/computed/set-point-applied-measure-item';
import { isMeasureItemNumeric } from '../../is-measure-item-numeric';

export function setpointAppliedReducer(
  dtos: MeasureItemDto[],
): SetpointAppliedMeasureItem | null {
  const setpointApplied = dtos?.find(
    (item) => item.measure === 'SetpointApplied',
  );
  const setpointReceived = dtos?.find(
    (item) => item.measure === 'SetpointReceived',
  );
  const setpointMotive = dtos?.find(
    (item) => item.measure === 'SetpointMotive',
  );
  const setpointReference = dtos?.find(
    (item) => item.measure === 'SetpointReference',
  );
  const activePower = dtos?.find((item) => item.measure === 'ActivePower');

  if (!isMeasureItemNumeric(setpointApplied)) {
    return null;
  }

  return {
    ...setpointApplied,
    measure: 'SetpointApplied',
    value: {
      setpointApplied: Number(setpointApplied?.value),
      setpointReceived: isMeasureItemNumeric(setpointReceived)
        ? setpointReceived.value
        : null,
      setpointMotive: isMeasureItemNumeric(setpointMotive)
        ? setpointMotive.value
        : null,
      setpointReference: isMeasureItemNumeric(setpointReference)
        ? setpointReference.value
        : null,
      activePower: isMeasureItemNumeric(activePower) ? activePower.value : null,
    },
  };
}
