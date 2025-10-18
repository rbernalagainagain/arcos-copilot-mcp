import { PowerStatus } from './power-status';
import { Nullable } from '../../../core/types/nullable';

export interface PowerStatusResult {
  status: PowerStatus;
  activePower: Nullable<number>;
}
