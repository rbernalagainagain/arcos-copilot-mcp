import { Sort } from '../../core/types/sort';
import { EventScope } from './events-scope';

export interface UnmanagedEventsPayload {
  severity?: string;
  sort?: Sort;
  page: number;
  limit: number;
  scope?: EventScope;
  assetPath?: string;
  includeAcknowledged?: boolean;
}
