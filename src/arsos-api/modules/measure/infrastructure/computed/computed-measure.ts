import { MeasureItem } from '../../domain/measure-item';
import { SimpleMeasureName } from '../../domain/simple-measure-name';
import { resourceReducer } from './resource/resource';
import { srapReducer } from './srap';
import { activePowerReducer } from './active-power/active-power';
import { setpointReceivedReducer } from './setpoint-received/setpoint-received';
import { setpointAppliedReducer } from './set-point-applied-dependencies/setpoint-applied';
import { MeasureItemDto } from '../measure-item-dto';
import { AssetReference } from '../../domain/asset-reference';
import { activePowerDependencies } from './active-power/active-power-dependencies';
import { srapDependencies } from './srap/srap-dependencies';
import { setpointReceivedDependencies } from './setpoint-received/setpoint-received-dependencies';
import { setpointAppliedDependencies } from './set-point-applied-dependencies/set-point-applied-dependencies';
import { resourceDependencies } from './resource/resource-dependencies';
import { MeasureName } from '@arsos/sdk';
import { ratedPower } from './rated-power';
import { voSetpointEnabled } from './vo-setpoint-enabled';
import { voSetPointEnabledDependencies } from './vo-set-point-enabled-dependencies';
import { voModuleEnabledDependencies } from './vo-module-enabled-dependencies';
import { voModuleEnabled } from './vo-module-enabled';
import { hmiStatusReducer } from './hmi-status/hmi-status';
import { hmiStatusDependencies } from './hmi-status/hmi-status-dependencies';
import { yawAngleReducer } from './yaw-angle/yaw-angle';
import { yawAngleDependencies } from './yaw-angle/yaw-angle-dependencies';
import { yawMisalignmentReducer } from './yaw-misalignment/yaw-misalignment';
import { yawMisalignmentDependencies } from './yaw-misalignment/yaw-misalignment-dependencies';

export type ComputedMeasureDependencies = readonly SimpleMeasureName[];

export type ComputedMeasureReducer = (
  measureItemDtos: MeasureItemDto[],
  asset?: AssetReference,
) => MeasureItem | null;

export type ComputedMeasureName =
  | 'resource'
  | 'srap'
  | 'activePower'
  | 'setpointReceived'
  | 'setpointApplied'
  | 'voSetpointEnabled'
  | 'voModuleEnabled'
  | 'HMI_Status'
  | 'ratedPower'
  | 'yawAngle'
  | 'yawMisalignment';

export type ComputedMeasure = [
  ComputedMeasureDependencies,
  ComputedMeasureReducer,
];
const computedMeasures: Record<ComputedMeasureName, ComputedMeasure> = {
  resource: [resourceDependencies, resourceReducer],
  srap: [srapDependencies, srapReducer],
  activePower: [activePowerDependencies, activePowerReducer],
  setpointReceived: [setpointReceivedDependencies, setpointReceivedReducer],
  setpointApplied: [setpointAppliedDependencies, setpointAppliedReducer],
  ratedPower: [[], ratedPower],
  HMI_Status: [hmiStatusDependencies, hmiStatusReducer],
  voSetpointEnabled: [voSetPointEnabledDependencies, voSetpointEnabled],
  voModuleEnabled: [voModuleEnabledDependencies, voModuleEnabled],
  yawAngle: [yawAngleDependencies, yawAngleReducer],
  yawMisalignment: [yawMisalignmentDependencies, yawMisalignmentReducer],
};

export function resolveMeasure(
  measure: MeasureName,
): readonly SimpleMeasureName[] {
  if (!isComputedMeasure(measure)) {
    return [measure];
  }
  return resolveComputedMeasure(measure);
}

export function isComputedMeasure(
  measure: string,
): measure is ComputedMeasureName {
  return !!computedMeasures[measure as ComputedMeasureName];
}

export function resolveComputedMeasure(
  measure: ComputedMeasureName,
): ComputedMeasureDependencies {
  return computedMeasures[measure][0];
}

export function reduceComputedMeasure(
  measure: ComputedMeasureName,
  dtos: MeasureItemDto[],
  assetReference?: AssetReference,
): MeasureItem | null {
  return computedMeasures[measure][1](dtos ?? [], assetReference) || null;
}
