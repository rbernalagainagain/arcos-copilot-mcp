import { MeasureItem } from '../../../domain/measure-item';
import { MeasureItemDto } from '../../measure-item-dto';
import { AssetReference } from '../../../domain/asset-reference';
import { resourceDependencies } from './resource-dependencies';
import { DeviceType } from '../../../../asset/domain/device/device-type';
import { replaceCommasWithDots } from '../../../../../core/utils/replace-commas-with-dots';

import { isMeasureItemNumeric } from '../../is-measure-item-numeric';

export const resourceReducer = (
  dtos: MeasureItemDto[],
  assetReference?: AssetReference,
): MeasureItem | null => {
  if (!assetReference) {
    throw new Error('Asset reference is required to compute resource');
  }

  const measureName = getResourceMeasure(assetReference.type);
  const dto = dtos.find(({ measure }) => measure === measureName);

  if (!dto) {
    return null;
  }

  const dtoWithDotsValue = {
    ...dto,
    value: replaceCommasWithDots(dto.value),
  };

  if (!isMeasureItemNumeric(dtoWithDotsValue)) {
    return null;
  }

  const value = dtoWithDotsValue.value;

  return {
    ...dto,
    measure: measureName,
    value: value,
  };
};

function getResourceMeasure(
  type: DeviceType,
): (typeof resourceDependencies)[number] {
  switch (type) {
    case 'PVSite':
    case 'CT':
    case 'TSolarSite':
    case 'Inverter':
      return 'Irradiance';
    case 'WindSite':
    case 'WindTurbine':
      return 'WindSpeed';
    case 'HydroSite':
      return 'RiverFlow';
    case 'HydroTurbine':
      return 'TurbineFlow';
    default:
      throw new Error(`Unsupported asset type: ${type}`);
  }
}
