export type NestedKeyOf<T extends object> = {
  [K in keyof T & (string | number)]: T[K] extends object | undefined
    ? `${K}` | `${K}.${NestedKeyOf<NonNullable<T[K]>>}`
    : `${K}`;
}[keyof T & (string | number)];
