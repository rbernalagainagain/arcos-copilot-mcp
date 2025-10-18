/**
 * A singleton class for managing dependencies in a centralized container.
 * This container allows registering, retrieving, and checking for the existence
 * of instances by their keys.
 */
export class DependencyContainer {
  private static instance: DependencyContainer;
  private _map = new Map<string, unknown>();

  /**
   * Retrieves the singleton instance of the DependencyContainer.
   * If it does not exist, it creates a new instance.
   *
   * @returns The singleton instance of the DependencyContainer.
   */
  static getInstance(): DependencyContainer {
    if (!this.instance) {
      this.instance = new DependencyContainer();
    }

    return this.instance;
  }

  /**
   * Registers a dependency in the container with a specified key.
   *
   * @template T - The type of the value being registered.
   * @param key - The unique identifier for the dependency.
   * @param value - The instance of the dependency to register.
   */
  register<T>(key: string, value: T): void {
    this._map.set(key, value);
  }

  /**
   * Retrieves a dependency from the container by its key.
   *
   * @template T - The expected type of the dependency.
   * @param key - The unique identifier for the dependency.
   * @returns The instance of the dependency associated with the provided key.
   * @throws An error if the key is not found in the container.
   */
  get<T>(key: string): T {
    const instance = this._map.get(key);

    if (!instance) {
      throw new Error(`Instance with key ${key} not found`);
    }

    return this._map.get(key) as T;
  }

  /**
   * Checks whether a dependency is registered in the container.
   *
   * @param key - The unique identifier for the dependency.
   * @returns `true` if the dependency is registered, `false` otherwise.
   */
  has(key: string): boolean {
    return this._map.has(key);
  }

  /**
   * Clears all registered dependencies in the container.
   */
  static reset(): void {
    if (this.instance) {
      this.instance._map.clear();
      this.instance = undefined as unknown as DependencyContainer;
    }
  }
}
