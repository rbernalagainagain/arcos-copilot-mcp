import { isNumber } from '../../number/is-number';
import { isString } from '../is-string';

export interface GetInitialsOptions {
  ignoreWords?: string[];
  initialCount?: number;
}

export function getInitials(
  value: unknown,
  options: GetInitialsOptions = {},
): string {
  if (!isString(value)) {
    return '';
  }
  const ignoreWords = options.ignoreWords ?? [];
  let words = value.trim().split(/\s+/);
  ignoreWords.forEach((wordToIgnore) => {
    words = words.filter((word) => word !== wordToIgnore);
  });

  if (isNumber(options.initialCount)) {
    words = words.slice(0, options.initialCount);
  }

  return words
    .map((word) => word[0])
    .join('')
    .toUpperCase();
}
