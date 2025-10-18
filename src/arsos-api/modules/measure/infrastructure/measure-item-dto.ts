export interface MeasureItemDto<T = unknown> {
  assetPath: string;
  value: T;
  q: number;
  ts: number;
  measure: string;
  progress: number;
}
