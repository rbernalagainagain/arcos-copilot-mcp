import { EventRepository } from '../domain/event.repository';
import { EventScope } from '../domain/events-scope';
import { EventStats } from '../domain/event-stats';
import { AggregatedEvents } from '../domain/aggregated-events';
import { AggregatedEventsPayload } from '../domain/aggregated-events-payload';
import { EventsPayload, ExportEventsPayload } from '../domain/events-payload';
import { Paginated } from '../../core/types/paginated';
import { UnmanagedEventsPayload } from '../domain/unmanaged-events-payload';
import { EventAdapter } from '../domain/event.adapter';
import { Alarm } from '../domain/alarm';
import { AcknowledgePayload } from '../domain/acknowledge-payload';
import { AssetService } from '../../asset/application/asset.service';
import { CreateEventOperatorNotePayload } from '../domain/create-operator-note-payload';
import { firstValueFrom } from 'rxjs';
import { ArsosEventDto } from '../infrastructure/arsos-event-dto';
import { CSV_TYPE, downloadFile } from '@arsos/core/utils/download';

export class EventService {
  constructor(
    private readonly eventRepository: EventRepository,
    private readonly assetService: AssetService,
  ) {}

  async exportEvents(payload: ExportEventsPayload): Promise<void> {
    const response = await this.eventRepository.exportEvents(payload);
    downloadFile(response, CSV_TYPE, 'events_export.csv');
  }

  async getEvents(payload: EventsPayload): Promise<Paginated<Alarm>> {
    const paginatedEvents = await this.eventRepository.getEvents(payload);
    return this.mapEventsToAlarms(paginatedEvents);
  }

  async getAssetUnmanagedEventStats(
    assetPath: string,
    includeAcknowledged = false,
  ): Promise<EventStats> {
    return await this.eventRepository.getAssetUnmanagedEventStats(
      assetPath,
      includeAcknowledged,
    );
  }

  async getUnmanagedEventStats(scope: EventScope): Promise<EventStats> {
    return await this.eventRepository.getEventsStatsByScope(scope);
  }

  getAggregatedEvents(
    payload: AggregatedEventsPayload,
  ): Promise<AggregatedEvents> {
    return this.eventRepository.getAggregatedEvents(payload);
  }

  async getUnmanagedEvents(
    payload: UnmanagedEventsPayload,
  ): Promise<Paginated<Alarm>> {
    const paginatedEvents =
      await this.eventRepository.getUnmanagedEvents(payload);
    return this.mapEventsToAlarms(paginatedEvents);
  }

  async acknowledge(payload: AcknowledgePayload): Promise<void> {
    return this.eventRepository.acknowledge(payload);
  }

  async createOperatorNote(
    payload: CreateEventOperatorNotePayload,
  ): Promise<void> {
    return this.eventRepository.createOperatorNote(payload);
  }

  private async mapEventsToAlarms({
    paging,
    data,
  }: Paginated<ArsosEventDto>): Promise<Paginated<Alarm>> {
    const alarms = await Promise.all(
      data.map(async (event) => {
        const asset = await firstValueFrom(
          this.assetService.getAssetByPath(event.path),
        );
        return new EventAdapter().toAlarm(event, asset);
      }),
    );

    return {
      paging,
      data: alarms,
    };
  }
}
