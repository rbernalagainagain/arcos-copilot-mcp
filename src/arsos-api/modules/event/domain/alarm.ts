import { Asset, AssetGroup } from '@arsos/sdk';
import { SiteTechnology } from '../../site/domain/site-technology';
import { Event } from './event';

export interface Alarm extends Event {
  siteTechnology: SiteTechnology | null;
  assetGroup: AssetGroup | null;
  assetType: Asset['type'] | null;
  timezone: string | null;
  hasAcknowledge: boolean;
  isActive: boolean;
  [key: string]: unknown;
}
