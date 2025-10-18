import { DeviceLocalRepository } from './device-local.repository';
import { firstValueFrom, of } from 'rxjs';
import { PortfolioMother } from '../../domain/portfolio.mother';
import { mock } from 'jest-mock-extended';
import { PortfolioStore } from '../../../core/store/portfolio.store';
import { Device } from '../../domain/device/device';

describe('DeviceLocalRepository', () => {
  it('should return devices by path', async () => {
    const { deviceLocalRepository, portfolioStore, mockGet } = setup();

    const actual = await firstValueFrom(
      deviceLocalRepository.getDeviceByPath('foo'),
    );

    expect(actual).toEqual([PortfolioMother.realPortfolio().devices[0]]);
    expect(portfolioStore.get).toHaveBeenCalledTimes(1);
    expect(mockGet).toHaveBeenCalledWith('foo');
  });

  it('should return all tenant devices', async () => {
    const { deviceLocalRepository, portfolioStore, mockGet } = setup();

    const actual = await firstValueFrom(
      deviceLocalRepository.getTenantDevices(),
    );

    expect(actual).toEqual([PortfolioMother.realPortfolio().devices[0]]);
    expect(portfolioStore.get).toHaveBeenCalled();
    expect(mockGet).toHaveBeenCalled()
  });
});

function setup() {
  const portfolioStore = mock<PortfolioStore>();
  const mockGet = jest
    .fn()
    .mockReturnValue([PortfolioMother.realPortfolio().devices[0]]);
  const mockPortfolio = {
    get: mockGet,
    values: mockGet,
  };

  portfolioStore.get.mockReturnValue(
    of({
      portfolio: mockPortfolio as unknown as Map<string, Device[]>,
    }),
  );

  return {
    portfolioStore,
    deviceLocalRepository: new DeviceLocalRepository(portfolioStore),
    mockGet,
  };
}
