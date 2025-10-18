import { MeasureItem } from '../measure-item';
import { Nullable } from '../../../core/types/nullable';

export type ActivePowerComposedMeasureItem = MeasureItem<
  {
    activePower: Nullable<number>;
    setpointReceived: Nullable<number>;
    HMI_Status: Nullable<string>;
  },
  'activePower'
>;
