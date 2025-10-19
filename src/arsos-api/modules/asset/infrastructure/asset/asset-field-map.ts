import type { EntityField } from '../entity-fields';
import type { NestedKeyOf } from '../../../core/types/nested-keys';

import type { AssetPartial } from '../../domain/asset/asset-partial';

export const assetFieldMap: Record<EntityField, NestedKeyOf<AssetPartial>> = {
  controlSystem: 'controlSystem',
  country: 'country',
  timezone: 'timezone',
  ratedPower: 'ratedPower',
  tsoOrder: 'tsoOrder',
  regulatorType: 'regulatorType',
  latitude: 'latitude',
  ActivePowerCommited: 'activePowerCommited',
  longitude: 'longitude',
  name: 'path',
  label: 'name',
  type: 'type',
  SetpointReference: 'setpointReference',
  PinnedByOperator: 'pinnedByOperator',
  OperatorNotes: 'operatorNotes',
  AssignedOperator: 'assignedOperator',
  Owner: 'owner',
  OwnerContactInformation: 'ownerContactInformation',
  Operator: 'operator',
  OperatorContactInformation: 'operatorContactInformation',
  StaticInfo: 'staticInfo',
  ConnectionPoint: 'connectionPoint',
  'calculations.price.profitability.enabled': 'hasPriceRobot',
  po92regulation: 'tsoGridCodes.po92regulation',
  po311srap: 'tsoGridCodes.po311srap',
  po75srad: 'tsoGridCodes.po75srad',
  cosPhiMaxLimit: 'cosPhiMax',
  cosPhiMinLimit: 'cosPhiMin',
} as const;
