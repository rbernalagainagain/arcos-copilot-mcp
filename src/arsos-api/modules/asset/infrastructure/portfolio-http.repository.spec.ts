import { mock } from 'jest-mock-extended';
import { HttpService } from '@arsos/sdk';
import { StoreDb } from '../../core/store/store.db';
import { Storage } from '../../core/types/storage';
import { PortfolioHttpRepository } from './portfolio-http.repository';
import { Device } from '../domain/device/device';
import { PortfolioDtoMother } from './portfolio-dto.mother';
import { PortfolioMother } from '../domain/portfolio.mother';

describe.skip('PortfolioHttpRepository', () => {
  it('should call storage and storeDb to seed portfolio', async () => {
    const { http, storeDb, storage, portfolioHttpRepository } = setup();
    http.get.mockResolvedValue(PortfolioDtoMother.realPortfolioDto());

    await portfolioHttpRepository.seedPortfolio();

    expect(storeDb.bulkPut).toHaveBeenCalledWith(
      'portfolio',
      PortfolioMother.realPortfolio().devices,
    );
    expect(storage.setItem).toHaveBeenCalled();
    expect(http.get).toHaveBeenCalledWith('/api/arsos-api/asset/portfolio');
  });

  it('should return true if portfolio is stale', async () => {
    const { http, storage, portfolioHttpRepository } = setup();
    http.get.mockResolvedValue({
      hash: 'stale',
    });
    storage.getItem.mockReturnValue('hashPortfolio');

    const actual = await portfolioHttpRepository.isStalePortfolio();

    expect(actual).toBe(true);
    expect(http.get).toHaveBeenCalledWith(
      '/api/arsos-api/asset/portfolio?hashOnly=true',
    );
  });

  it('should return false if portfolio is not stale', async () => {
    const { http, storage, portfolioHttpRepository } = setup();
    http.get.mockResolvedValue({
      hash: 'hashPortfolio',
    });
    storage.getItem.mockReturnValue('hashPortfolio');

    const actual = await portfolioHttpRepository.isStalePortfolio();

    expect(actual).toBe(false);
  });

  it('should return true if hash is not present', async () => {
    const { storage, portfolioHttpRepository } = setup();
    storage.getItem.mockReturnValue(null);

    const actual = await portfolioHttpRepository.isStalePortfolio();

    expect(actual).toBe(true);
  });
});

function setup() {
  const http = mock<HttpService>();
  const storeDb = mock<StoreDb<void, Device>>();
  const storage = mock<Storage>();

  return {
    http,
    storeDb,
    storage,
    portfolioHttpRepository: new PortfolioHttpRepository(
      http,
      storeDb,
      storage,
    ),
  };
}
