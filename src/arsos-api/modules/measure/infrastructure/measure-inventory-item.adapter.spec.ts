import { MeasureInventoryItemAdapter } from './measure-inventory-item.adapter';
import { MeasureInventoryItemDtoMother } from './measure-inventory-item-dto.mother';
import { MeasureInventoryItemMother } from '../domain/measure-inventory-item.mother';

describe('MeasureInventoryItemAdapter', () => {
  it('should adapter dto to inventory item', () => {
    const actual = new MeasureInventoryItemAdapter().toModel(
      MeasureInventoryItemDtoMother.create()[0],
    );

    expect(actual).toEqual(MeasureInventoryItemMother.create()[0]);
  });

  it('should adapter dto without description to inventory item', () => {
    const actual = new MeasureInventoryItemAdapter().toModel(
      MeasureInventoryItemDtoMother.create()[1],
    );

    expect(actual).toEqual(MeasureInventoryItemMother.create()[1]);
  });
});
