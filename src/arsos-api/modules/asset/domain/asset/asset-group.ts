import type { Asset } from "./asset";

export const assetGroups = [
  'site',
  'device',
  'battery',
  'substation',
  'programming-unit',
  'regulation-zone',
  'portfolio',
] as const;
export type AssetGroup = (typeof assetGroups)[number];

export const assetTypeGroupMap: Record<Asset['type'], AssetGroup> = {
  Analyzer: 'device',
  BatterySite: 'battery',
  BioSite: 'site',
  CogenerationSite: 'site',
  CT: 'device',
  default: 'device',
  GenericSite: 'site',
  Global: 'portfolio',
  HydroSite: 'site',
  HydroTurbine: 'device',
  Inverter: 'device',
  Meteo: 'device',
  Meter: 'device',
  Portfolio: 'portfolio',
  PVSite: 'site',
  Sector: 'device',
  StringBox: 'device',
  Substation: 'substation',
  TSolarSite: 'site',
  Tracker: 'device',
  WindSite: 'site',
  WindTurbine: 'device',
  RegulationZone: 'regulation-zone',
  ProgramUnit: 'programming-unit',
  PPC: 'device',
};

export function getAssetGroup(assetType: Asset['type']): AssetGroup {
  return assetTypeGroupMap[assetType];
}
