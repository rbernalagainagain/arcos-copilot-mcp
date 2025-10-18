import { AssetPath, HttpService } from '@arsos/sdk';
import { MeasureInventoryRepository } from '../domain/measure-inventory.repository';
import { MeasureInventoryItem } from '../domain/measure-inventory-item';
import { MeasureInventoryItemDto } from './measure-inventory-item-dto';
import { MeasureInventoryItemAdapter } from './measure-inventory-item.adapter';

export class MeasureInventoryHttpRepository
  implements MeasureInventoryRepository
{
  private readonly baseUrl = '/api/arsos-api/asset/measures';

  constructor(private readonly httpService: HttpService) {}

  async getMeasureInventory(
    assetPaths: AssetPath[],
  ): Promise<MeasureInventoryItem[]> {
    const dto = await this.httpService.post<MeasureInventoryItemDto[]>(
      this.baseUrl,
      assetPaths,
      {
        fallback: <T>() => {
          return [] as unknown as T;
        },
      },
    );
    const adapter = new MeasureInventoryItemAdapter();
    return dto.map(adapter.toModel);
  }
}
