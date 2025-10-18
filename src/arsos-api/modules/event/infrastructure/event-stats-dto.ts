export interface EventStatsDto {
  bySeverity: Partial<{
    CRITICAL: number;
    MAJOR: number;
    MINOR: number;
    WARNING: number;
    INDETERMINATE: number;
  }>;
}
