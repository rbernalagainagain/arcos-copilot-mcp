import Dexie, { liveQuery, Table } from 'dexie';
import { defer, Observable } from 'rxjs';

export class StoreDb<MEASURE_ITEMS = void, PARK = void> extends Dexie {
  measureItems!: Table<MEASURE_ITEMS, number>;

  constructor() {
    super('ARSOS_RT_STORE');
    this.version(1).stores({
      measureItems: '[assetPath+measure], assetPath, measure',
    });
  }

  bulkPut<T extends MEASURE_ITEMS | PARK>(
    table: 'measureItems',
    data: T[],
  ): Promise<number> {
    return (this[`${table}`] as Table).bulkPut(data);
  }

  // istanbul ignore next
  liveQuery<T>(query: () => T | Promise<T>): Observable<T> {
    return defer(() => liveQuery(query));
  }
}
