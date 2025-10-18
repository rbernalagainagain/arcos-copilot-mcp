import { HttpService } from '@arsos/sdk';
import { mock } from 'jest-mock-extended';
import { EventHttpRepository } from './event-http.repository';
import { EventStatsDtoMother } from './event-stats-dto.mother';
import { EventStatsMother } from '../domain/event-stats.mother';
import { AggregatedEventsPayload } from '../domain/aggregated-events-payload';
import { AggregatedEventsDtoMother } from './aggregated-events-dto.mother';
import { AggregatedEventsMother } from '../domain/aggregated-events.mother';

describe('EventHttpRepository', () => {
  it('should call http service with correct url', async () => {
    const { httpService, eventHttpRepository } = setup();

    await eventHttpRepository.getEventsStatsByScope('GM');

    expect(httpService.get).toHaveBeenCalledWith(
      '/api/arsos-api/historian/events/unmanaged/stats',
      {
        params: {
          scope: 'GM',
        },
      },
    );
  });

  it('should return event stats', async () => {
    const { eventHttpRepository } = setup();

    const actual = await eventHttpRepository.getEventsStatsByScope('GM');

    expect(actual).toEqual(EventStatsMother.eventStats());
  });

  it('should return event stats until property not exist', async () => {
    const { eventHttpRepository, httpService } = setup();
    httpService.get.mockResolvedValue(
      EventStatsDtoMother.eventStatsDtoWithoutAlerts(),
    );

    const actual = await eventHttpRepository.getEventsStatsByScope('GM');

    expect(actual).toEqual(EventStatsMother.eventStatsWithoutAlerts());
  });

  it('should call http service with correct url for aggregated events', async () => {
    const { httpService, eventHttpRepository } = setup();
    const payload: AggregatedEventsPayload = {
      aggregationFields: ['severity'],
      assets: ['SOLAR_Cerrinco_DCT'],
      from: '2025-01-09T16:04:51.461Z',
      to: '2025-02-08T16:04:51.461Z',
      topCount: 1,
    };
    httpService.post.mockResolvedValue(
      AggregatedEventsDtoMother.aggregatedEventsDto(),
    );

    await eventHttpRepository.getAggregatedEvents(payload);

    expect(httpService.post).toHaveBeenCalledWith(
      '/api/arsos-api/historian/events/aggregates',
      payload,
    );
  });

  it('should return aggregated events', async () => {
    const { eventHttpRepository, httpService } = setup();
    const payload: AggregatedEventsPayload = {
      aggregationFields: ['severity'],
      assets: ['SOLAR_Cerrinco_DCT'],
      from: '2025-01-09T16:04:51.461Z',
      to: '2025-02-08T16:04:51.461Z',
      topCount: 1,
    };

    httpService.post.mockResolvedValue(
      AggregatedEventsDtoMother.aggregatedEventsDto(),
    );

    const actual = await eventHttpRepository.getAggregatedEvents(payload);

    expect(actual).toEqual(AggregatedEventsMother.aggregatedEvents());
  });
});

function setup() {
  const httpService = mock<HttpService>();
  httpService.get.mockResolvedValue(EventStatsDtoMother.eventStatsDto());

  return {
    httpService,
    eventHttpRepository: new EventHttpRepository(httpService),
  };
}
