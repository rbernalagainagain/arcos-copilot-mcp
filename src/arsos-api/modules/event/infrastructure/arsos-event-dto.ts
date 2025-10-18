export interface ArsosEventDto {
  id: number;
  // eventId: any; ?? what´s this
  openEventLogId: number;
  closeEventLogId?: number;
  type: string;
  severity: string | null;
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
  iecCategory: string;
  componentName: string | null;
  comments: number;
  operatorNote: {
    id: number;
    type: string | null;
    iecCategory: string | null;
    severity: string | null;
    userCode: string | null;
    message: string | null;
    componentName: string | null;
    author: string;
    comments: number | null;
    utcLastModified: string;
  } | null;
  acknowledgeDate: string | null;
  acknowledgeMessage: string | null;
  acknowledgeUser: string | null;
}
