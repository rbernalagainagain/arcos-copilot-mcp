import { MeasureItem } from '@arsos/sdk';
import { MeasureItemDto } from '../../infrastructure/measure-item-dto';

export type SetpointReceivedMeasureItem = MeasureItem<
  {
    setpointReceived: MeasureItemDto<number>;
    setpointMotive: MeasureItemDto | undefined;
    setpointApplied: MeasureItemDto | undefined;
  },
  'setpointReceived'
>;
