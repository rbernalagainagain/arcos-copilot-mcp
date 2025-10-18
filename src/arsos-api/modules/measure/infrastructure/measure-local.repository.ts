import { MeasureRepository } from '../domain/measure.repository';
import { StoreDb } from '../../core/store/store.db';
import { MeasureItemDto } from './measure-item-dto';
import { MeasureItem } from '../domain/measure-item';
import { SimpleMeasureName } from '../domain/simple-measure-name';
import { AssetPath } from '../../core/types/asset-path';
import { isString } from '../../../core/utils/string/is-string';
import { resolveMeasure } from './computed/computed-measure';
import { AssetReference } from '../domain/asset-reference';
import { reduceMeasure } from '../domain/measure-catalog';
import { MeasureName } from '../domain/measure-name';
import { Observable } from 'rxjs';

export class MeasureLocalRepository implements MeasureRepository {
  constructor(private readonly storeDb: StoreDb<MeasureItemDto>) {}

  getMeasureItemsByPath(assetPath: AssetPath): Observable<MeasureItem[]> {
    return this.storeDb.liveQuery(async () => {
      const measuredItems = await this.storeDb.measureItems
        .where('assetPath')
        .equals(assetPath)
        .toArray();
      return measuredItems as MeasureItem[];
    });
  }

  getMeasureItemByAssetPath(
    assetPath: AssetPath,
    measure: MeasureName,
    assetReference?: AssetReference,
  ): Observable<MeasureItem | null> {
    return this.storeDb.liveQuery(async () => {
      const measureItems = await this.storeDb.measureItems
        .where('[assetPath+measure]')
        .anyOf(this.buildQuery(assetPath, measure))
        .toArray();

      return this.processQueryResult(measure, measureItems, assetReference);
    });
  }

  private buildQuery(
    assetPaths: string | string[],
    measure: MeasureName,
    defaultMeasures?: readonly SimpleMeasureName[],
    queryParts: [string, SimpleMeasureName][] = [],
  ): [string, SimpleMeasureName][] {
    const resolvedMeasures = defaultMeasures || resolveMeasure(measure);
    if (isString(assetPaths)) {
      return this.buildQuery([assetPaths], measure, resolvedMeasures);
    }

    if (assetPaths.length === 0) {
      return queryParts;
    }

    const assetPathsClone = [...assetPaths];

    const assetPath = assetPathsClone.shift();
    queryParts.push(
      ...resolvedMeasures.map((resolvedMeasure) => {
        const queryPart: [string, SimpleMeasureName] = [
          // eslint-disable-next-line @typescript-eslint/ban-ts-comment
          // @ts-expect-error
          assetPath,
          resolvedMeasure,
        ];
        return queryPart;
      }),
    );

    return this.buildQuery(
      assetPathsClone,
      measure,
      resolvedMeasures,
      queryParts,
    );
  }

  private processQueryResult<T extends MeasureName>(
    measure: T,
    dtos: MeasureItemDto[],
    assetReference?: AssetReference,
  ): MeasureItem | null {
    return reduceMeasure(measure, dtos, assetReference);
  }
}
