import type { ClazzMap } from './clazz-map';

export type InstanceTypeFromKey<K extends keyof ClazzMap> =
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-expect-error
  ClazzMap[K]['useClass'] extends new (...args: never[]) => infer R ? R : never;
