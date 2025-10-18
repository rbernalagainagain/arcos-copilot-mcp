import { Asset } from '@arsos/sdk';

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export type AssetReference = Pick<
  Asset,
  'path' | 'name' | 'type' | 'ratedPower' | 'setpointReference'
> & {
  coordinates?: Coordinates;
};
