import { Storage as CustomStorage } from '../../types/storage';

/**
 * LocalStorage wrapper implementing the CustomStorage interface.
 * Provides a standardized way to interact with browser localStorage or other storage mechanisms.
 */
export class LocalStorage implements CustomStorage {
  constructor(private readonly storage: Storage) {}

  /**
   * Retrieves the value associated with the given key from the storage.
   *
   * @param key - The key to look up.
   * @returns The value as a string, or null if not found.
   */
  getItem<T extends string>(key: string): T | null {
    return this.storage.getItem(key) as T | null;
  }

  /**
   * Removes the item associated with the given key from the storage.
   *
   * @param key - The key of the item to remove.
   */
  removeItem(key: string): void {
    this.storage.removeItem(key);
  }

  /**
   * Stores a key-value pair in the storage.
   *
   * @param key - The key to associate the value with.
   * @param value - The value to store.
   */
  setItem<T extends string>(key: string, value: T): void {
    this.storage.setItem(key, value);
  }

  /**
   * Clears all key-value pairs in the storage.
   */
  clear(): void {
    this.storage.clear();
  }
}
