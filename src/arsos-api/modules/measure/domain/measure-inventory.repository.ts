import { AssetPath } from '@arsos/sdk';
import { MeasureInventoryItem } from './measure-inventory-item';

export interface MeasureInventoryRepository {
  getMeasureInventory(assetPaths: AssetPath[]): Promise<MeasureInventoryItem[]>;
}
