export interface TimeSeriesPayload {
  assets: string[];
  measures: string[];
  from: string;
  to: string;
  samplerate: string;
  filled: boolean;
  timezone: string;
}
