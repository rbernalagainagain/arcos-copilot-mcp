import { mock } from 'jest-mock-extended';
import { EventRepository } from '../domain/event.repository';
import { EventService } from './event.service';
import { EventStatsMother } from '../domain/event-stats.mother';
import { AggregatedEventsMother } from '../domain/aggregated-events.mother';
import { AggregatedEventsPayload } from '../domain/aggregated-events-payload';

describe('EventService', () => {
  it('should return event stats', async () => {
    const { eventRepository, eventService } = setup();
    eventRepository.getEventsStatsByScope.mockResolvedValue(
      EventStatsMother.eventStats(),
    );

    const actual = await eventService.getUnmanagedEventStats('GM');

    expect(actual).toEqual(EventStatsMother.eventStats());
  });

  it('should call event repository with correct scope', async () => {
    const { eventRepository, eventService } = setup();

    await eventService.getUnmanagedEventStats('GM');

    expect(eventRepository.getEventsStatsByScope).toHaveBeenCalledWith('GM');
  });

  it('should return aggregated events', async () => {
    const { eventRepository, eventService } = setup();
    const payload: AggregatedEventsPayload = {
      aggregationFields: ['severity'],
      assets: ['SOLAR_Cerrinco_DCT'],
      from: '2025-01-09T16:04:51.461Z',
      to: '2025-02-08T16:04:51.461Z',
      topCount: 1,
    };
    eventRepository.getAggregatedEvents.mockResolvedValue(
      AggregatedEventsMother.aggregatedEvents(),
    );

    const actual = await eventService.getAggregatedEvents(payload);

    expect(actual).toEqual(AggregatedEventsMother.aggregatedEvents());
  });

  it('should call event repository with correct payload', async () => {
    const { eventRepository, eventService } = setup();
    const payload: AggregatedEventsPayload = {
      aggregationFields: ['severity'],
      assets: ['SOLAR_Cerrinco_DCT'],
      from: '2025-01-09T16:04:51.461Z',
      to: '2025-02-08T16:04:51.461Z',
      topCount: 1,
    };

    await eventService.getAggregatedEvents(payload);

    expect(eventRepository.getAggregatedEvents).toHaveBeenCalledWith(payload);
  });
});

function setup() {
  const eventRepository = mock<EventRepository>();

  return {
    eventRepository,
    eventService: new EventService(eventRepository),
  };
}
