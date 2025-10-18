import { clazzMap } from '../repository-manager/clazz-map';

export type ClazzMap = {
  [K in (typeof clazzMap)[number]['provide']]: Extract<
  (typeof clazzMap)[number],
  { provide: K }
> & { multi: boolean };
};

