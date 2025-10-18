import { MeasureItem } from './measure-item';
import { AssetPath } from '../../core/types/asset-path';
import { AssetReference } from './asset-reference';
import { MeasureName } from './measure-name';
import { Observable } from 'rxjs';

export interface MeasureRepository {
  getMeasureItemByAssetPath(
    assetPath: AssetPath,
    measure: MeasureName,
    assetReference?: AssetReference,
  ): Observable<MeasureItem | null>;
  getMeasureItemsByPath(assetPath: AssetPath): Observable<MeasureItem[]>;
}
