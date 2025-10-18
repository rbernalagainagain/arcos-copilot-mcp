import { MeasureRepository } from '../domain/measure.repository';
import { MeasureInventoryRepository } from '../domain/measure-inventory.repository';
import { AssetPath } from '../../core/types/asset-path';
import { MeasureItem } from '../domain/measure-item';
import { AssetReference } from '../domain/asset-reference';
import { MeasureName } from '@arsos/sdk';
import { defer, Observable } from 'rxjs';
import type { MeasureObservables } from '../../../feature/monitoring/site-overview/application/measure-observables';
import { MeasureInventoryItem } from '../domain/measure-inventory-item';

export class MeasureService {
  constructor(
    private readonly measureRepository: MeasureRepository,
    private readonly measureInventoryRepository: MeasureInventoryRepository,
  ) {}

  getMeasureItemsByPath(assetPath: AssetPath): Observable<MeasureItem[]> {
    return this.measureRepository.getMeasureItemsByPath(assetPath);
  }

  getMeasureByPath(
    assetPath: AssetPath,
    measure: MeasureName,
    assetReference?: AssetReference,
  ): Observable<MeasureItem | null> {
    return this.measureRepository.getMeasureItemByAssetPath(
      assetPath,
      measure,
      assetReference,
    );
  }

  getMeasuresByPath(
    assetPath: AssetPath,
    measures: readonly MeasureName[],
    assetReference: AssetReference,
  ): MeasureObservables {
    return measures.reduce((acc, name) => {
      return {
        ...acc,
        [name]: defer(() =>
          this.getMeasureByPath(assetReference.path, name, {
            path: assetPath,
            name: assetReference.name,
            type: assetReference.type,
            setpointReference: assetReference.setpointReference ?? 0,
            ratedPower: assetReference.ratedPower ?? 0,
          }),
        ),
      };
    }, {} as MeasureObservables);
  }

  async getMeasureInventory(
    assetPaths: AssetPath[],
    unit?: string,
  ): Promise<MeasureInventoryItem[]> {
    try {
      const measureInventory =
        await this.measureInventoryRepository.getMeasureInventory(assetPaths);

      if (unit) {
        return measureInventory.filter((measure) => measure.unit === unit);
      }
      return measureInventory;
    } catch (error) {
      console.warn('Failed to get measure inventory:', error);
      return [];
    }
  }
}
