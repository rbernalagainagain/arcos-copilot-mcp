import type { Currency } from '../../../core/types/currency';
import type { DeviceType } from '../device/device-type';

interface AssetTsoGridCodes {
  po92regulation: null | 'none' | 'local' | 'remote';
  po311srap: null | 'yes' | 'no';
  po75srad: null | 'yes' | 'no';
}

export interface Asset {
  activePowerCommited?: number | null;
  assignedOperator?: string | null;
  children?: Asset[];
  connectionPoint?: string | null;
  controlSystem?: string | null;
  country: string;
  hasPriceRobot?: boolean;
  id: string;
  identifier?: string;
  label: string | null;
  latitude?: number | null;
  longitude?: number | null;
  marketCurrency: Currency;
  name: string;
  operator?: string | null;
  operatorContactInformation?: string | null;
  operatorNotes?: string | null;
  owner?: string | null;
  ownerContactInformation?: string | null;
  isSite: boolean;
  isGU: boolean;
  path: string;
  pinnedByOperator?: boolean | null;
  ratedPower?: number | null;
  regulatorType?: string | null;
  setpointReference?: number | null;
  staticInfo?: string | null;
  tsoGridCodes?: AssetTsoGridCodes;
  tsoOrder?: number | null;
  type: DeviceType;
  timezone: string;
  cosPhiMax?: number | null;
  cosPhiMin?: number | null;
  parentPath?: string;
}
