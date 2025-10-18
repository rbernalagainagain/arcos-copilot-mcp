import { StoreLocal } from '../../core/store/store.local';
import { MeasureItem } from '../domain/measure-item';

export class MeasureStore extends StoreLocal<{
  measureItems: Map<string, MeasureItem>;
}> {
  constructor() {
    super({
      measureItems: new Map<string, MeasureItem>(),
    });
  }
}
