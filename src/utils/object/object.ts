export function isEmpty(obj: Record<string, unknown>): boolean {
  return Object.keys(obj).length === 0;
}

export function cleanObject<
  T extends Record<string, unknown> = Record<string, unknown>,
>(obj: T, keysToOmit: (string | number | symbol)[]): Partial<T> {
  return (Object.keys(obj) as (keyof T)[]).reduce((acc, key) => {
    if (keysToOmit.includes(key)) {
      return acc;
    }

    if (obj[key] !== null) {
      acc[key] = obj[key];
    }

    return acc;
  }, {} as T);
}
