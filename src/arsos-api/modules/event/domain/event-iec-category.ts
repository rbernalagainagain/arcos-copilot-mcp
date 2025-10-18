import { isString } from '@arsos/core/utils/string/is-string';

export const eventIecCategories = [
  'forcedoutage',
  'forcemajeure',
  'fullperformance',
  'informationunavailable',
  'none',
  'outofelectricalspec',
  'outofenvironmentalspecification',
  'partialperformance',
  'plannedcorrectiveactions',
  'requestedshutdown',
  'scheduledmaintenance',
  'suspended',
  'technicalstandby',
] as const;
export type EventIecCategory = (typeof eventIecCategories)[number];

export function isEventIecCategory(
  iecCategory?: string | null,
): iecCategory is EventIecCategory {
  if (!isString(iecCategory)) {
    return false;
  }
  return eventIecCategories.includes(iecCategory as EventIecCategory);
}

export function getEventIecCategoryPriority(
  iecCategory: EventIecCategory,
): number | null {
  switch (iecCategory.toLowerCase()) {
    case 'fullperformance':
      return 1;
    case 'partialperformance':
      return 2;
    case 'technicalstandby':
      return 3;
    case 'outofenvironmentalspecification':
      return 4;
    case 'requestedshutdown':
      return 5;
    case 'outofelectricalspec':
      return 6;
    case 'scheduledmaintenance':
      return 7;
    case 'plannedcorrectiveactions':
      return 8;
    case 'forcedoutage':
      return 9;
    case 'suspended':
      return 10;
    case 'forcemajeure':
      return 11;
    case 'informationunavailable':
      return 12;
    case 'none':
      return 0;
  }
  return null;
}
