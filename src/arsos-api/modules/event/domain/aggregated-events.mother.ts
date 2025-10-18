import { AggregatedEvents } from './aggregated-events';

export class AggregatedEventsMother {
  static aggregatedEvents(): AggregatedEvents {
    return {
      aggregationFields: ['type'],
      data: [
        {
          fields: ['REGULATION'],
          count: 114,
        },
        {
          fields: ['COMM'],
          count: 4,
        },
        {
          fields: ['TSOREGULATIONREQUEST'],
          count: 7,
        },
        {
          fields: ['WARNING'],
          count: 2,
        },
        {
          fields: ['NONCOMPLIANCE'],
          count: 2,
        },
      ],
    };
  }
}
