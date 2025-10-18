import { MeasureItem } from '../../domain/measure-item';
import { MeasureItemDto } from '../measure-item-dto';
import { isNumeric } from '../../../../core/utils/is-numeric';
import { AssetReference } from '../../domain/asset-reference';
import { srapDependencies } from './srap/srap-dependencies';
import { SrapValue } from '../../domain/srap/srap-value';
import { SrapMeasureItem } from '../../domain/computed/srap-measure-item';

export const srapReducer = (
  dtos: MeasureItemDto[],
  asset?: AssetReference,
): SrapMeasureItem | null => {
  const value = getSrapValue(dtos);

  if (!asset) {
    return null;
  }

  return {
    assetPath: asset.path,
    measure: 'srap',
    progress: 100,
    q: 1,
    ts: getLastTimestamp(dtos),
    value,
  };
};

function getSrapValue(dtos: MeasureItemDto[]): SrapValue {
  const [
    connectedWithDD,
    srapPreselectionRequest,
    srapFastCurtailmentRequest,
    srapMediumCurtailmentRequest,
    srapSlowCurtailmentRequest,
  ] = getAssetItems(dtos);

  if (!isNumeric(connectedWithDD?.value)) {
    return SrapValue.NO_SRAP;
  }

  if (Number(connectedWithDD?.value) === 0) {
    return SrapValue.NO_COMMUNICATION;
  }

  if (Number(srapPreselectionRequest?.value) === 0) {
    return SrapValue.NO_REGULATION;
  }

  if (Number(srapFastCurtailmentRequest?.value) === 1) {
    return SrapValue.FAST_REGULATION;
  }

  if (Number(srapMediumCurtailmentRequest?.value) === 1) {
    return SrapValue.MEDIUM_REGULATION;
  }

  if (Number(srapSlowCurtailmentRequest?.value) === 1) {
    return SrapValue.SLOW_REGULATION;
  }

  return SrapValue.PRESELECTED;
}

function getAssetItems(dtos: MeasureItemDto[]): (MeasureItem | undefined)[] {
  return srapDependencies.map(
    (measureName) =>
      dtos.find(({ measure }) => measure === measureName) as MeasureItem,
  );
}

function getLastTimestamp(dtos: MeasureItemDto[]): number | null {
  const lastTimestamp = dtos.reduce((acc, item) => {
    return Math.max(acc, item?.ts);
  }, Number.MIN_SAFE_INTEGER);

  if (lastTimestamp !== Number.MIN_SAFE_INTEGER) {
    return lastTimestamp;
  }

  return null;
}
