export interface TimeSeries {
  asset: string;
  ts: Date;
  [key: string]: number | string | Date;
}
