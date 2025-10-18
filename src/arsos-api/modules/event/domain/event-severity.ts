import { isString } from '@arsos/core/utils/string/is-string';

export const eventSeverities = [
  'critical',
  'major',
  'minor',
  'warning',
  'indeterminate',
] as const;
export type EventSeverity = (typeof eventSeverities)[number];

export function isEventSeverity(severity?: string): severity is EventSeverity {
  if (!isString(severity)) {
    return false;
  }
  return eventSeverities.includes(severity as EventSeverity);
}
