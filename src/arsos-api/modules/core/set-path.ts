export function setPath<T extends Record<string, unknown>>(
  obj: T,
  path: string,
  value: unknown,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Record<string, any> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const keys = path.split('.') as (keyof any)[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let current: any = obj;

  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];

    if (typeof current[key] !== 'object' || current[key] === null) {
      // If the intermediate object doesn't exist, create it
      current[key] = {};
    }

    current = current[key];
  }

  // Set the value at the final key
  current[keys[keys.length - 1]] = value;

  return obj;
}
