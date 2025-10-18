export interface Sort<T extends string = string> {
  key: T;
  direction: 'asc' | 'desc';
}

