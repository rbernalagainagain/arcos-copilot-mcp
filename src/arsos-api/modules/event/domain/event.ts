import { EventIecCategory } from './event-iec-category';
import { EventOperatorNote } from './event-operator-note';
import { EventSeverity } from './event-severity';
import { EventType } from './event-type';

export interface Event {
  id: string;
  // eventId: any; ?? what´s this
  openEventLogId: number;
  closeEventLogId?: number;
  type: EventType;
  severity: EventSeverity;
  startDate: string;
  endDate: string | null;
  duration: number;
  path: string;
  label: string;
  sitePath: string;
  siteLabel: string;
  streamName: string;
  streamValue: string;
  alarmCode: string;
  message: string;
  iecCategory: EventIecCategory | null;
  componentName: string | null;
  comments: number;
  operatorNote: EventOperatorNote | null;
  acknowledgeDate: string | null;
  acknowledgeMessage: string | null;
  acknowledgeUser: string | null;
}
