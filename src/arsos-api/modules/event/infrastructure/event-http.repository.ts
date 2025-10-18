import { EventRepository } from '../domain/event.repository';
import { EventOperatorNote, HttpService } from '@arsos/sdk';
import { EventStatsDto } from './event-stats-dto';
import { EventStatsAdapter } from './event-stats.adapter';
import { EventStats } from '../domain/event-stats';
import { EventScope } from '../domain/events-scope';
import { AggregatedEventsPayload } from '../domain/aggregated-events-payload';
import { AggregatedEvents } from '../domain/aggregated-events';
import { AggregatedEventsDto } from './aggregated-events-dto';
import { AggregatedEventsAdapter } from './aggregated-events.adapter';
import { EventsPayload, ExportEventsPayload } from '../domain/events-payload';
import { Paginated } from '../../core/types/paginated';
import { ArsosEventDto } from './arsos-event-dto';
import { UnmanagedEventsPayload } from '../domain/unmanaged-events-payload';
import { AcknowledgePayload } from '../domain/acknowledge-payload';
import { CreateEventOperatorNotePayload } from '../domain/create-operator-note-payload';
import { cleanObject } from '@arsos/core/utils/object';
import { AssetUnmanagedEventsParams } from './asset-unmanaged-events-params';

export class EventHttpRepository implements EventRepository {
  private readonly baseUrl = '/api/arsos-api/historian/events';
  private readonly eventManagerBaseUrl = '/api/arsos-api/eventmanager';

  constructor(private readonly http: HttpService) {}

  async getEvents(payload: EventsPayload): Promise<Paginated<ArsosEventDto>> {
    const { sort, ...rest } = payload;

    return this.http.post<Paginated<ArsosEventDto>>(this.baseUrl, {
      ...rest,
      ...(sort && { sort: [`${sort.key}:${sort.direction}`] }),
    });
  }

  async exportEvents(payload: ExportEventsPayload): Promise<string> {
    const { sort, ...rest } = payload;

    return this.http.post<string>(
      this.baseUrl,
      {
        ...rest,
        ...(sort && { sort: [`${sort.key}:${sort.direction}`] }),
      },
      {
        headers: {
          accept: 'text/csv',
        },
        responseType: 'text',
      },
    );
  }

  async getEventsStatsByScope(scope: EventScope): Promise<EventStats> {
    const eventStats = await this.http.get<EventStatsDto>(
      `${this.baseUrl}/unmanaged/stats`,
      {
        params: {
          scope,
        },
      },
    );
    return new EventStatsAdapter().toModel(eventStats);
  }

  async getAssetUnmanagedEventStats(
    assetPath: string,
    includeAcknowledged: boolean,
  ): Promise<EventStats> {
    const params: AssetUnmanagedEventsParams = {
      assetPath,
    };

    if (includeAcknowledged) {
      params.includeAcknowledged = true;
    }

    const eventStats = await this.http.get<EventStatsDto>(
      `${this.baseUrl}/unmanaged/stats`,
      {
        params,
      },
    );
    return new EventStatsAdapter().toModel(eventStats);
  }

  async getUnmanagedEvents(
    payload: UnmanagedEventsPayload,
  ): Promise<Paginated<ArsosEventDto>> {
    const { sort, ...rest } = payload;
    return this.http.get<Paginated<ArsosEventDto>>(
      `${this.baseUrl}/unmanaged`,
      {
        params: {
          ...rest,
          ...(sort && { sort: [`${sort.key}:${sort.direction}`] }),
        },
      },
    );
  }

  async getAggregatedEvents(
    payload: AggregatedEventsPayload,
  ): Promise<AggregatedEvents> {
    const aggregatedEvents = await this.http.post<AggregatedEventsDto>(
      `${this.baseUrl}/aggregates`,
      payload,
    );

    return new AggregatedEventsAdapter().toModel(aggregatedEvents);
  }

  async acknowledge(payload: AcknowledgePayload): Promise<void> {
    return this.http.post<void>(`${this.eventManagerBaseUrl}/ack`, payload);
  }

  createOperatorNote(
    payload: EventOperatorNote | CreateEventOperatorNotePayload,
  ): Promise<void> {
    return this.http.post<void>(
      `${this.eventManagerBaseUrl}/notes`,
      this.cleanOperatorNotePayload(payload),
    );
  }

  private cleanOperatorNotePayload(
    operatorNote: EventOperatorNote | CreateEventOperatorNotePayload,
  ): Omit<CreateEventOperatorNotePayload, 'eventLogIds'> {
    const keysToOmit = ['author', 'id', 'utcLastModified'];

    return cleanObject(operatorNote, keysToOmit);
  }
}
