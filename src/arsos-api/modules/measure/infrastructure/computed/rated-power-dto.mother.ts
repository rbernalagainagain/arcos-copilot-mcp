import { AssetReference } from '../../domain/asset-reference';

export class RatedPowerDtoMother {
  static assetReferenceWithRatedPowerMock(ratedPower = 100): AssetReference {
    return {
      path: 'asset/path',
      name: 'Asset Name',
      id: 'asset-id',
      ratedPower,
    };
  }

  static assetReferenceWithoutRatedPowerMock(): AssetReference {
    return {
      path: 'asset/path',
      name: 'Asset Name',
      id: 'asset-id',
    };
  }

  static assetReferenceWithNullRatedPowerMock(): AssetReference {
    return {
      path: 'asset/path',
      name: 'Asset Name',
      id: 'asset-id',
      ratedPower: null,
    };
  }
}
