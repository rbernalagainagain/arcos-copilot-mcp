export interface TimeSeriesDto {
  Asset: string;
  Ts: string;
  [key: string]: number | string | undefined;
}
