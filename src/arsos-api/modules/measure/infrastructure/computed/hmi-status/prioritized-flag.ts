import { StatusFlags } from './status-flags';
import { Definitions } from './definitions';

export type SortIndex = number;
export type StatusFlag = number;
export type HmiStatusType = string;

const SortIndex_Available = 0;
const SortIndex_Warning = 1;
const SortIndex_Meteo = 2;
const SortIndex_Nocturne = 3;
const SortIndex_Grid = 4;
const SortIndex_Comm = 5;
const SortIndex_Error = 6;
const SortIndex_Curtailment = 7;
const SortIndex_SetpointReceived = 8;
const SortIndex_NonCompliance = 9;

export type PrioritizedFlag = [StatusFlag, HmiStatusType, SortIndex];

export const PRIORITIZED_FLAG_LIST: readonly PrioritizedFlag[] = [
  [StatusFlags.Available, Definitions.HmiStatus_Available, SortIndex_Available],
  [StatusFlags.Nocturne, Definitions.HmiStatus_Nocturne, SortIndex_Nocturne],
  [StatusFlags.CommChecker, Definitions.HmiStatus_CommChecker, SortIndex_Comm],
  [StatusFlags.Error, Definitions.HmiStatus_Error, SortIndex_Error],
  [
    StatusFlags.NonCompliance,
    Definitions.HmiStatus_NonCompliance,
    SortIndex_NonCompliance,
  ],
  [
    StatusFlags.Regulation,
    Definitions.HmiStatus_Curtailment,
    SortIndex_Curtailment,
  ],
  [
    StatusFlags.TsoRegulationRequest,
    Definitions.HmiStatus_TsoSetpointReceived,
    SortIndex_SetpointReceived,
  ],
  [StatusFlags.Grid, Definitions.HmiStatus_Grid, SortIndex_Grid],
  [StatusFlags.Maintenance, Definitions.HmiStatus_Maintenance, SortIndex_Error],
  [StatusFlags.ManualStop, Definitions.HmiStatus_ManualStop, SortIndex_Error],
  [StatusFlags.Warning, Definitions.HmiStatus_Warning, SortIndex_Warning],
  [StatusFlags.Meteo, Definitions.HmiStatus_MeteoAlert, SortIndex_Meteo],
];
