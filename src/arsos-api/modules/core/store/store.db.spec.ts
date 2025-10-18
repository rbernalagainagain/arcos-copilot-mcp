import { StoreDb } from './store.db';

describe.skip('StoreDb', () => {
  it('should initialize the database with the correct schema', async () => {
    const storeDb = await setup();

    expect(storeDb.tables.length).toBeGreaterThan(0);
    expect(storeDb.tables.map(({ name }) => name)).toContain('measureItems');
    expect(storeDb.tables.map(({ name }) => name)).toContain('portfolio');
  });

  // it('should insert data using bulkPut', async () => {
  //   const storeDb = await setup();
  //   const data: { assetPath: string; measure: string; value: number }[] = [
  //     { path: 'site1', measure: 'temperature', value: 25 },
  //     { path: 'site2', measure: 'windSpeed', value: 12 },
  //   ];
  //
  //   await storeDb.bulkPut('measureItems', data);
  //   const count = await storeDb.measureItems.count();
  //
  //   expect(count).toBe(2);
  // });
});

async function setup() {
  await clearIndexedDB();

  return new StoreDb<{
    assetPath: string;
    measure: string;
    value: number;
  }>();
}

async function clearIndexedDB(): Promise<void> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.deleteDatabase('ARSOS_RT_STORE');
    request.onsuccess = () => resolve();
    request.onerror = (event) => reject(event);
  });
}
