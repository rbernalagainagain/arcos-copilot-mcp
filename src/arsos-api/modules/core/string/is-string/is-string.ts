export function isString(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    value.trim() !== '' &&
    !Array.isArray(value) &&
    value !== null &&
    typeof value !== 'boolean'
  );
}
