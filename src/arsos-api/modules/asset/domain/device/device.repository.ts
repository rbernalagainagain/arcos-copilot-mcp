import type { Device } from './device';
import { Observable } from 'rxjs';
import type { AssetPath } from "../../../core/types/asset-path";

export interface DeviceRepository {
  isLoaded(): Observable<boolean>;
  getDeviceByPath(assetPath: AssetPath): Observable<Device[]>;
  getTenantDevices(): Observable<Device[]>;
}
