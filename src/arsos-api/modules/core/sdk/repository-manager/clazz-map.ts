/**
 * Runtime provider configuration array.
 *
 * Each entry declares a provider with:
 * - provide: unique key used to register and resolve the provider at runtime.
 * - useClass: the class/constructor used to instantiate the provider.
 * - deps: ordered list of dependency keys that will be resolved and passed to the constructor.
 *         Items in this array can be string keys or typed arrays (e.g. ['scada'] as string[]).
 * - expose (optional): when true, the provider is part of the public whitelist exported by PublicWhitelist.
 *
 * Notes:
 * - The array is declared `as const` to preserve literal types for `provide` and other fields,
 *   allowing the derived TypeScript types below to be precise.
 * - A DI/resolver should instantiate a provider by resolving each `deps` entry (in order)
 *   and calling `new useClass(...resolvedDeps)`. Providers with `expose: true` should be
 *   included in the outward-facing API of the container.
 */
import { PortfolioStore } from "../../store/portfolio.store";
import { PortfolioHttpRepository } from "../../../asset/infrastructure/portfolio-http.repository";
import { PortfolioService } from "../../../asset/application/portfolio.service";
import { DeviceLocalRepository } from "../../../asset/infrastructure/device/device-local.repository";
import { AssetService } from "../../../asset";

export const clazzMap = [
  {
    provide: "portfolioStore",
    useClass: PortfolioStore,
    deps: [],
    expose: true,
  },
  {
    provide: "portfolioRepository",
    useClass: PortfolioHttpRepository,
    deps: ["httpService", "portfolioStore"],
  },
  {
    provide: "portfolio",
    useClass: PortfolioService,
    deps: ["portfolioRepository"],
    expose: true,
  },
  {
    provide: "deviceRepository",
    useClass: DeviceLocalRepository,
    deps: ["portfolioStore"],
  },
  {
    provide: "asset",
    useClass: AssetService,
    deps: ["deviceRepository"],
    expose: true,
  },
] as const;

/**
 * Utility conditional type that extracts the `provide` key from an element type `T`
 * only if that element has `expose: true`.
 *
 * Example:
 *   ExposedProviderOf<{ provide: 'x'; expose: true } | { provide: 'y' }> => 'x'
 */
type ExposedProviderOf<T> = T extends { provide: infer P; expose: true }
  ? P
  : never;

/**
 * Union type of all provider keys marked with `expose: true` in `clazzMap`.
 *
 * This type is useful to express the public whitelist of providers that a DI container
 * should expose to external consumers.
 *
 * Example result (conceptual):
 *   'portfolioStore' | 'measureStore' | 'auth' | ... (only those with expose: true)
 */

export type PublicWhitelist = ExposedProviderOf<(typeof clazzMap)[number]>;
