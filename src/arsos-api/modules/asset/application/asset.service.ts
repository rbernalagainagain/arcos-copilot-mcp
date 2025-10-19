import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { DeviceAdapter } from "../domain/device/device.adapter";
import { DeviceTypeEnum } from "../../core/types/device-type";
import type { DeviceRepository } from "../domain/device/device.repository";
import type { Asset } from "../domain/asset/asset";
import type { Device } from "../domain/device/device";

export class AssetService {
  constructor(private readonly deviceRepository: DeviceRepository) {}

  isLoaded(): Observable<boolean> {
    return this.deviceRepository.isLoaded();
  }

  getAssetByPath(path: string): Observable<Asset | null> {
    return this.deviceRepository
      .getDeviceByPath(path)
      .pipe(
        map((devices) =>
          devices.length > 0
            ? new DeviceAdapter().toAsset(devices[0] as Device)
            : null,
        ),
      );
  }

  getTenantGus(): Observable<Asset[]> {
    return this.getTenantSites().pipe(
      map((sites) =>
        sites.map((site) => ({
          ...site,
          children: (site.children ?? []).filter(({ isGU }) => isGU),
        })),
      ),
    );
  }

  getTenantSites(): Observable<Asset[]> {
    return this.deviceRepository
      .getTenantDevices()
      .pipe(
        map((devices) =>
          devices
            .map((device) => new DeviceAdapter().toAsset(device))
            .filter(({ isSite }) => isSite),
        ),
      );
  }

  // TODO maybe is not necessary or refactor. Asset object return if is gus
  getAssetGus(path: string): Observable<Asset[] | undefined> {
    return this.getAssetByPath(path).pipe(
      map((asset) => asset?.children ?? []),
      map((children) =>
        children?.filter(
          (child) =>
            child.type === DeviceTypeEnum.HydroTurbine ||
            child.type === DeviceTypeEnum.Inverter ||
            child.type === DeviceTypeEnum.WindTurbine,
        ),
      ),
    );
  }
}
