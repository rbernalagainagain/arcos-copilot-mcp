export interface AggregatedEventsPayload {
  from: string;
  to: string;
  aggregationFields: string[];
  types?: string[];
  topCount: number;
  isOpened?: boolean;
  sites?: string[];
  assets?: string[];
}

