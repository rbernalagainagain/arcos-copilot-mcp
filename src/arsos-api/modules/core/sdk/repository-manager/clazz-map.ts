import { AuthHttpRepository } from '../../auth/infrastructure/auth-http.repository';
import { DeviceLocalRepository } from '../../../asset/infrastructure/device/device-local.repository';
import { SiteHttpRepository } from '../../../site/infrastructure/site-http.repository';
import { AssetService } from '../../../asset/application/asset.service';
import { SignalRClient } from '../../realtime/infrastructure/signal-r-client';
import { SignalRService } from '../../realtime/application/signal-r.usecase';
import { MeasureLocalRepository } from '../../../measure/infrastructure/measure-local.repository';
import { MeasureService } from '../../../measure/application/measure.service';
import { EventService } from '../../../event/application/event.service';
import { EventHttpRepository } from '../../../event/infrastructure/event-http.repository';
import { PortfolioHttpRepository } from '../../../asset/infrastructure/portfolio-http.repository';
import { PortfolioService } from '../../../asset/application/portfolio.service';
import {
  RealtimeControlHttpRepository
} from '../../../realtime-control/infrastructure/realtime-control-http.repository';
import { AuthService } from '../../auth/application/auth.service';
import { TimeSeriesHttpRepository } from '../../../time-series/infrastructure/time-series-http.repository';
import { TimeSeriesService } from '../../../time-series/application/time-series.service';
import { PortfolioStore } from '../../store/portfolio.store';
import { MeasureInventoryHttpRepository } from '../../../measure/infrastructure/measure-inventory-http.repository';
import { MeasureStore } from '../../../measure/infrastructure/measure.store';
import { AlarmsBooksHttpRepository } from '../../../alarms-books/infrastructure/alarms-books-http.repository';
import { AlarmsBooksService } from '../../../alarms-books/application/alarms-books.service';
import { UserHttpRepository } from '../../../user/infrastructure/repository/user-http.repository';
import { UserService } from '@arsos/sdk';
import { PermissionsHttpRepository } from '../../../permissions/infrastructure/permissions-http.repository';
import { PermissionsService } from '../../../permissions';
import { SiteService } from '../../../site/application/site.service';
import { RealtimeControlService } from '../../../realtime-control/application/realtime-control.service';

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

export const clazzMap = [
  {
    provide: 'portfolioStore',
    useClass: PortfolioStore,
    deps: [],
    expose: true,
  },
  {
    provide: 'measureStore',
    useClass: MeasureStore,
    deps: [],
    expose: true,
  },
  {
    provide: 'authRepository',
    useClass: AuthHttpRepository,
    deps: ['httpService', 'tokenManager'],
  },
  {
    provide: 'auth',
    useClass: AuthService,
    deps: ['authRepository'],
    expose: true,
  },
  {
    provide: 'portfolioRepository',
    useClass: PortfolioHttpRepository,
    deps: ['httpService', 'portfolioStore', 'storage'],
  },
  {
    provide: 'portfolio',
    useClass: PortfolioService,
    deps: ['portfolioRepository'],
    expose: true,
  },
  {
    provide: 'deviceRepository',
    useClass: DeviceLocalRepository,
    deps: ['portfolioStore'],
  },
  {
    provide: 'siteRepository',
    useClass: SiteHttpRepository,
    deps: ['httpService'],
  },
  {
    provide: 'site',
    useClass: SiteService,
    deps: ['siteRepository', 'portfolio'],
    expose: true,
  },

  {
    provide: 'asset',
    useClass: AssetService,
    deps: ['deviceRepository'],
    expose: true,
  },
  {
    provide: 'signalRGateway',
    useClass: SignalRClient,
    deps: ['tokenManager', 'storeDb'],
  },
  {
    provide: 'measureRepository',
    useClass: MeasureLocalRepository,
    deps: ['storeDb'],
  },
  {
    provide: 'measureInventoryRepository',
    useClass: MeasureInventoryHttpRepository,
    deps: ['httpService'],
  },
  {
    provide: 'measure',
    useClass: MeasureService,
    deps: ['measureRepository', 'measureInventoryRepository'],
    expose: true,
  },
  {
    provide: 'eventRepository',
    useClass: EventHttpRepository,
    deps: ['httpService'],
  },
  {
    provide: 'event',
    useClass: EventService,
    deps: ['eventRepository', 'asset'],
    expose: true,
  },
  {
    provide: 'userRepository',
    useClass: UserHttpRepository,
    deps: ['httpService'],
  },
  {
    provide: 'user',
    useClass: UserService,
    deps: ['userRepository'],
    expose: true,
  },
  {
    provide: 'scada',
    useClass: SignalRService,
    deps: ['signalRGateway', ['scada'] as string[]],
  },
  {
    provide: 'realtimeControlRepository',
    useClass: RealtimeControlHttpRepository,
    deps: ['httpService'],
  },
  {
    provide: 'realtimeControl',
    useClass: RealtimeControlService,
    deps: ['realtimeControlRepository'],
    expose: true,
  },
  {
    provide: 'timeSeriesRepository',
    useClass: TimeSeriesHttpRepository,
    deps: ['httpService'],
  },
  {
    provide: 'timeSeries',
    useClass: TimeSeriesService,
    deps: ['timeSeriesRepository'],
    expose: true,
  },
  {
    provide: 'alarmsBooksRepository',
    useClass: AlarmsBooksHttpRepository,
    deps: ['httpService'],
  },
  {
    provide: 'alarmsBooksService',
    useClass: AlarmsBooksService,
    deps: ['alarmsBooksRepository'],
    expose: true,
  },
  {
    provide: 'permissionRepository',
    useClass: PermissionsHttpRepository,
    deps: ['httpService'],
  },
  {
    provide: 'permission',
    useClass: PermissionsService,
    deps: ['permissionRepository'],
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
