import { AssetPath } from '@arsos/sdk';
import { Device } from './device';
import { Observable } from 'rxjs';

export interface DeviceRepository {
  isLoaded(): Observable<boolean>;
  getDeviceByPath(assetPath: AssetPath): Observable<Device[]>;
  getTenantDevices(): Observable<Device[]>;
}
