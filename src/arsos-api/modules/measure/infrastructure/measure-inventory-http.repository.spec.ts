import { mock } from 'jest-mock-extended';
import { Asset, HttpService } from '@arsos/sdk';
import { MeasureInventoryHttpRepository } from './measure-inventory-http.repository';
import { MeasureInventoryItemDtoMother } from './measure-inventory-item-dto.mother';
import { MeasureInventoryItemMother } from '../domain/measure-inventory-item.mother';

describe('MeasureInventoryHttpRepository', () => {
  it.skip('getMeasureInventory should call http client with correct url and payload', async () => {
    const { httpClient, assets, repository } = setup();

    await repository.getMeasureInventory(assets);
    const expectedPayload = assets.map((asset) => asset.path);

    expect(httpClient.post).toHaveBeenCalledWith(
      '/api/arsos-api/asset/measures',
      expectedPayload,
    );
  });

  it('getMeasureInventory should return inventory items', async () => {
    const { assets, repository } = setup();

    const actual = await repository.getMeasureInventory(assets);

    expect(actual).toEqual(MeasureInventoryItemMother.create());
  });

  it('getMeasureInventory should handle errors from http client', async () => {
    const { httpClient, assets, repository } = setup();
    const error = new Error('Network error');
    httpClient.post.mockRejectedValue(error);

    await expect(repository.getMeasureInventory(assets)).rejects.toThrow(error);
  });
});

function setup() {
  const httpClient = mock<HttpService>();
  httpClient.post.mockResolvedValue(MeasureInventoryItemDtoMother.create());

  const assets: Asset[] = [
    { path: 'asset/path/1', name: 'Asset 1', type: 'type1' },
    { path: 'asset/path/2', name: 'Asset 2', type: 'type2' },
  ];

  const repository = new MeasureInventoryHttpRepository(httpClient);

  return {
    httpClient,
    assets,
    repository,
  };
}
