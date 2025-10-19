import type { DeviceRepository } from "../../domain/device/device.repository";
import type { Device } from "../../domain/device/device";
import { map, Observable } from "rxjs";
import { PortfolioStore } from "../../../core/store/portfolio.store";
import type { AssetPath } from "../../../core/types/asset-path";

export class DeviceLocalRepository implements DeviceRepository {
  constructor(private readonly portfolioStore: PortfolioStore) {}

  isLoaded(): Observable<boolean> {
    return this.portfolioStore.hasChanged();
  }

  getDeviceByPath(path: AssetPath): Observable<Device[]> {
    return this.portfolioStore.get().pipe(
      map((state) => {
        const devices = state.portfolio.get(path);
        return devices ? devices : [];
      }),
    );
  }

  getTenantDevices(): Observable<Device[]> {
    return this.portfolioStore
      .get()
      .pipe(map((state) => Array.from(state.portfolio.values()).flat()));
  }
}
