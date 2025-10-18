export interface AggregatedEventsDto {
  aggregationFields: string[];
  data: {
    fields: string[];
    count: number;
  }[];
}
