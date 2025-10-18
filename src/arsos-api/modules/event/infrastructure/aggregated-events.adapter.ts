import { Adapter } from '../../core/types/adapter';
import { AggregatedEvents } from '../domain/aggregated-events';
import { AggregatedEventsDto } from './aggregated-events-dto';

export class AggregatedEventsAdapter
  implements Adapter<AggregatedEvents, AggregatedEventsDto>
{
  toModel(dto: AggregatedEventsDto): AggregatedEvents {
    return {
      aggregationFields: dto.aggregationFields,
      data: dto.data.map((event) => ({
        fields: event.fields,
        count: event.count,
      })),
    };
  }
}
