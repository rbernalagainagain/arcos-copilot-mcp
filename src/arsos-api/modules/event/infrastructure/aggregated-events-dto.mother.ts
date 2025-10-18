import { AggregatedEventsDto } from './aggregated-events-dto';

export class AggregatedEventsDtoMother {
  static aggregatedEventsDto(): AggregatedEventsDto {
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
