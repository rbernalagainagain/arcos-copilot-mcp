import { EventStats } from './event-stats';
import { EventScope } from './events-scope';
import { AggregatedEvents } from './aggregated-events';
import { AggregatedEventsPayload } from './aggregated-events-payload';
import { Paginated } from '../../core/types/paginated';
import { ArsosEventDto } from '../infrastructure/arsos-event-dto';
import { EventsPayload, ExportEventsPayload } from './events-payload';
import { UnmanagedEventsPayload } from './unmanaged-events-payload';
import { AcknowledgePayload } from './acknowledge-payload';
import { EventOperatorNote } from './event-operator-note';
import { CreateEventOperatorNotePayload } from './create-operator-note-payload';

export interface EventRepository {
  getEvents(payload: EventsPayload): Promise<Paginated<ArsosEventDto>>;
  exportEvents(payload: ExportEventsPayload): Promise<string>;
  getUnmanagedEvents(
    payload: UnmanagedEventsPayload,
  ): Promise<Paginated<ArsosEventDto>>;
  getEventsStatsByScope(scope: EventScope): Promise<EventStats>;
  getAssetUnmanagedEventStats(
    assetPath: string,
    includeAcknowledged: boolean,
  ): Promise<EventStats>;
  getAggregatedEvents(
    payload: AggregatedEventsPayload,
  ): Promise<AggregatedEvents>;
  acknowledge(payload: AcknowledgePayload): Promise<void>;
  createOperatorNote(
    payload: EventOperatorNote | CreateEventOperatorNotePayload,
  ): Promise<void>;
}
