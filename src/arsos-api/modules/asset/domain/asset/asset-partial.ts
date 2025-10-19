import type { Asset } from './asset';

export type AssetPartial = Omit<
  Asset,
  'id' | 'marketCurrency' | 'label' | 'children' | 'park' | 'identifier'
>;
