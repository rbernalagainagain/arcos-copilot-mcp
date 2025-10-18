import { isString } from '@arsos/core/utils/string/is-string';

export const eventTypes = [
  'alarm',
  'available',
  'regulation',
  'maintenance',
  'manualstop',
  'warning',
  'error',
  'grid',
  'comm',
  'meteo',
  'tsoregulationrequest',
  'stop',
  'noncompliance',
  'arsos',
  'arsosnotify',
  'curtailed',
  'night',
  'nocturne',
] as const;
export type EventType = (typeof eventTypes)[number] | 'unknown';

export function isEventType(type: string): type is EventType {
  if (!isString(type) || type === 'unknown') {
    return false;
  }
  return eventTypes.includes(type as Exclude<EventType, 'unknown'>);
}
