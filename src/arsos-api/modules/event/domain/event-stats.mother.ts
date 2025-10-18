import { EventStats } from '@arsos/sdk';

export class EventStatsMother {
  static eventStats(): EventStats {
    return {
      warning: 313,
      major: 19,
      critical: 3,
      minor: 0,
      indeterminate: 0,
    };
  }

  static eventStatsWithoutAlerts(): EventStats {
    return {
      warning: 0,
      major: 0,
      critical: 0,
      minor: 0,
      indeterminate: 0,
    };
  }
}
