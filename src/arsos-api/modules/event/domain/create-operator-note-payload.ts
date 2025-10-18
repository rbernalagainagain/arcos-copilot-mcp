import { EventOperatorNote } from './event-operator-note';

export type CreateEventOperatorNotePayload = {
  eventLogIds: string[];
} & Partial<Omit<EventOperatorNote, 'author' | 'utcLastModified' | 'id'>>;
