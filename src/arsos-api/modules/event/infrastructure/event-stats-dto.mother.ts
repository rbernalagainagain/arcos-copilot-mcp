import { EventStatsDto } from './event-stats-dto';

export class EventStatsDtoMother {
  static eventStatsDto(): EventStatsDto {
    return {
      bySeverity: {
        WARNING: 313,
        MAJOR: 19,
        CRITICAL: 3,
      },
    };
  }

  static eventStatsDtoWithoutAlerts(): EventStatsDto {
    return {
      bySeverity: {},
    };
  }
}
