import { MeasureItemDto } from '../../measure-item-dto';
import { MeasureItem } from '@arsos/sdk';
import { Nullable } from '../../../../core/types/nullable';
import { StatusFlags } from './status-flags';
import { PRIORITIZED_FLAG_LIST, StatusFlag } from './prioritized-flag';

export type HmiStatusMeasureItem = MeasureItem<Nullable<string>, 'HMI_Status'>;

export function hmiStatusReducer(
  dtos: MeasureItemDto[],
): HmiStatusMeasureItem | null {
  const csComStateDto = dtos?.find(
    (item) => item.measure === 'CS_CommState',
  ) as MeasureItemDto<number> | undefined;

  const csStatusFlagsDto = dtos?.find(
    (item) => item.measure === 'CS_StatusFlags',
  );

  if (!csComStateDto) {
    return null;
  }

  const defaultTimeoutMs = 5 * 60 * 1000;
  const timeoutMs = defaultTimeoutMs;

  const now = Date.now();
  const isActive = now - csComStateDto.ts <= timeoutMs;

  if (
    isActive &&
    (!csStatusFlagsDto || typeof csStatusFlagsDto?.value !== 'number')
  ) {
    return {
      assetPath: csComStateDto.assetPath,
      ts: csComStateDto.ts,
      progress: csComStateDto.progress,
      q: csComStateDto.q,
      measure: 'HMI_Status',
      value: 'available',
    };
  }

  if (!csStatusFlagsDto) {
    return null;
  }

  const getFlags = () =>
    Object.values(StatusFlags).filter((v) => typeof v === 'number');
  const hasFlags = (flags: number, flag: StatusFlag) => (flags & flag) === flag;

  const flags = getFlags();
  const hmiStatusArray: [string, number][] = [];

  for (const flag of flags) {
    if (hasFlags(csStatusFlagsDto!.value as number, flag))
      PRIORITIZED_FLAG_LIST.forEach((item) => {
        if (item[0] === flag) {
          hmiStatusArray.push([item[1], item[2] as number]);
        }
      });
  }

  const sortHmiStatusByIndex = () => hmiStatusArray.sort((a, b) => a[1] - b[1]);
  const value = sortHmiStatusByIndex()
    .map(([status]) => status)
    .join(',');

  return {
    assetPath: csStatusFlagsDto.assetPath,
    ts: csStatusFlagsDto.ts,
    progress: csStatusFlagsDto.progress,
    q: csStatusFlagsDto.q,
    measure: 'HMI_Status',
    value,
  };
}
