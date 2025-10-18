export interface AggregatedEvents {
  aggregationFields: string[];
  data: {
    fields: string[];
    count: number;
  }[];
}


