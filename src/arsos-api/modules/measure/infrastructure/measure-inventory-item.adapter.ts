import { MeasureInventoryItem } from '../domain/measure-inventory-item';
import { MeasureInventoryItemDto } from './measure-inventory-item-dto';

export class MeasureInventoryItemAdapter {
  toModel(dto: MeasureInventoryItemDto): MeasureInventoryItem {
    return {
      name: dto.name,
      unit: dto.unit,
      ...(dto.description && { description: dto.description }),
    };
  }
}
