import { MeasureItem } from '@arsos/sdk';
import { Nullable } from '../../../core/types/nullable';

export type SetpointAppliedMeasureItem = MeasureItem<{
  setpointApplied: number;
  setpointReceived: Nullable<number>;
  setpointMotive: Nullable<number>;
  setpointReference: Nullable<number>;
  activePower: Nullable<number>;
}>;
