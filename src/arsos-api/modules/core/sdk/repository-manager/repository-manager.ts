import { DependencyContainer } from '../dependency-container';
import { clazzMap } from './clazz-map';
import type { ClazzMap } from '../types/clazz-map';
import type { InstanceTypeFromKey } from '../types/instance-type-from-key';

/**
 * Manages the lifecycle and retrieval of repository instances.
 * This class ensures that repositories are lazily instantiated
 * and stored in a centralized dependency container.
 */
export class RepositoryManager {
  private readonly dependencyContainer = DependencyContainer.getInstance();

  /**
   * Retrieves a repository instance by its key.
   * If the instance does not exist, it creates and registers it in the dependency container.
   *
   * @template K - The key type, representing a repository identifier in `ClazzMap`.
   * @param key - The unique identifier for the repository (e.g., 'assetRepository').
   * @returns The instance of the repository associated with the provided key.
   * @throws Will throw an error if the `clazzMap` does not contain the specified key.
   */
  get<K extends keyof ClazzMap>(key: K): InstanceTypeFromKey<K> {
    if (!this.has(key)) {
      this.createInstance(key);
    }

    return this.dependencyContainer.get(key) as InstanceTypeFromKey<K>;
  }

  /**
   * Checks whether a repository instance is already registered in the dependency container.
   *
   * @template K - The key type, representing a repository identifier in `ClazzMap`.
   * @param key - The unique identifier for the repository (e.g., 'authRepository').
   * @returns `true` if the repository instance is already registered, `false` otherwise.
   */
  private has<K extends keyof ClazzMap>(key: K): boolean {
    return this.dependencyContainer.has(key);
  }

  // @ts-ignore
  /**
   * Creates a new repository instance for the specified key and registers it in the dependency container.
   * This method resolves all the dependencies for the repository and initializes it.
   *
   * @template K - The key type, representing either a repository identifier in `ClazzMap`
   *               or a dependency listed in the `deps` array of `ClazzMap`.
   * @param key - The unique identifier for the repository or dependency.
   * @throws Will throw an error if the `clazzMap` does not contain a constructor for the provided key.
   * @throws Will throw an error if a required dependency is missing in the dependency container.
   */
  private createInstance<
    K extends keyof ClazzMap | ClazzMap[keyof ClazzMap]['deps'][number],
  >(key: K): void {
    const clazz = clazzMap.find(
      (c): c is Extract<typeof c, { provide: K }> => c.provide === key,
    );
    if (!clazz) {
      throw new Error(`Dependency not found: ${key}`);
    }

    const ClassConstructor = clazz.useClass;
    const deps = clazz.deps;
    let unProviderDeps: unknown[] = [];

    const resolvedDeps = deps
      .map((depKey) => {
        if (Array.isArray(depKey)) {
          unProviderDeps = depKey as string[];
          return;
        }

        if (!this.dependencyContainer.has(depKey as string)) {
          this.createInstance(depKey);
        }
        return this.dependencyContainer.get(depKey as string);
      })
      .filter((dep) => dep !== undefined);

    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    const instance = new ClassConstructor(...resolvedDeps, ...unProviderDeps);
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    this.dependencyContainer.register(key, instance);
  }
}
