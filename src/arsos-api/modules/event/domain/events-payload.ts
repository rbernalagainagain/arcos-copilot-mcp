import { Sort } from '../../core/types/sort';

export interface BaseEventsPayload {
  types?: string[];
  severities?: string[];
  sort?: Sort;
  paging?: {
    page: number;
    limit: number;
  };
  topCount?: number;
  aggregationFields?: string[];
  from: string;
  to: string;
  withDateRangeOverlap?: boolean;
  isOpened?: boolean;
  includeNotes?: boolean;
  assets?: string[];
  sites?: string[];
}

interface AssetsEventsPayload extends BaseEventsPayload {
  assets: string[];
}

interface SitesEventsPayload extends BaseEventsPayload {
  sites: string[];
}

interface SitesAndAssetsEventsPayload extends BaseEventsPayload {
  assets: string[];
  sites: string[];
}

export type EventsPayload =
  | AssetsEventsPayload
  | SitesEventsPayload
  | SitesAndAssetsEventsPayload;

export type ExportEventsPayload = Omit<EventsPayload, 'paging'>;
