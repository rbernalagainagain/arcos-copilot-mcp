import { Adapter } from '../../core/types/adapter';
import { EventStats } from '../domain/event-stats';
import { EventStatsDto } from './event-stats-dto';

export class EventStatsAdapter implements Adapter<EventStats, EventStatsDto> {
  toModel({ bySeverity }: EventStatsDto): EventStats {
    return {
      critical: bySeverity?.CRITICAL ?? 0,
      major: bySeverity?.MAJOR ?? 0,
      minor: bySeverity?.MINOR ?? 0,
      warning: bySeverity?.WARNING ?? 0,
      indeterminate: bySeverity?.INDETERMINATE ?? 0,
    };
  }
}
