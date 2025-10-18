import { mock } from 'jest-mock-extended';
import { DeviceRepository } from '../domain/device/device.repository';
import { AssetService } from './asset.service';
import { PortfolioMother } from '../domain/portfolio.mother';
import { firstValueFrom, of } from 'rxjs';
import { DeviceType } from '../domain/device/device-type';

describe('AssetService', () => {
  it('should call the asset repository', () => {
    const { deviceRepository, assetService } = setup();
    deviceRepository.getDeviceByPath.mockReturnValue(
      of([PortfolioMother.realPortfolio().devices[0]]),
    );

    assetService.getAssetByPath('path');

    expect(deviceRepository.getDeviceByPath).toHaveBeenCalled();
  });

  it('should return only one asset', async () => {
    const { deviceRepository, assetService } = setup();
    deviceRepository.getDeviceByPath.mockReturnValue(
      of([PortfolioMother.realPortfolio().devices[0]]),
    );

    const actual = await firstValueFrom(assetService.getAssetByPath('path'));
    expect(actual).toEqual({
      country: 'FR',
      path: 'PARK_Casares',
      name: 'WF Cipres',
      type: 'WindSite',
      id: 'b8f93f80-ddf2-11ed-880d-a747be800b8c',
      marketCurrency: 'EUR',
      label: 'WF Cipres',
      isSite: true,
      isGU: false,
      identifier: undefined,
      timezone: 'Europe/Paris',
      children: [
        {
          ratedPower: 2000,
          country: '',
          timezone: '',
          controlSystem: 'Enercon',
          path: 'PARK_Casares.Enercon70_2MW.001',
          name: 'CIP-001',
          type: 'WindTurbine',
          id: '357fd330-a042-11ef-b78c-ade30ef1c2e5',
          marketCurrency: 'EUR',
          label: 'CIP-001',
          identifier: '001',
          isSite: false,
          isGU: true,
          children: [],
          parentPath: 'PARK_Casares',
        },
      ],
    });
  });

  it('should return null if asset is not found', async () => {
    const { deviceRepository, assetService } = setup();
    deviceRepository.getDeviceByPath.mockReturnValue(of([]));

    const actual = await firstValueFrom(
      assetService.getAssetByPath('not_exist'),
    );

    expect(actual).toBeNull();
  });

  it('should return tenant sites when devices are available', async () => {
    const { deviceRepository, assetService } = setup();
    const devices = PortfolioMother.realPortfolio().devices;
    deviceRepository.getTenantDevices.mockReturnValue(of(devices));

    const actual = await firstValueFrom(assetService.getTenantSites());

    const siteDevicesCount = devices.filter(
      (device) =>
        device.type === 'WindSite' ||
        device.type === 'PVSite' ||
        device.type === 'HydroSite' ||
        device.type === 'BioSite' ||
        device.type === 'CogenerationSite' ||
        device.type === 'GenericSite' ||
        device.type === 'TSolarSite' ||
        device.type === 'BatterySite',
    ).length;

    expect(actual.length).toBe(siteDevicesCount);

    actual.forEach((asset) => {
      expect(asset.isSite).toBe(true);
    });

    expect(deviceRepository.getTenantDevices).toHaveBeenCalled();
  });

  it('should return empty array when no tenant devices are available', async () => {
    const { deviceRepository, assetService } = setup();
    deviceRepository.getTenantDevices.mockReturnValue(of([]));

    const actual = await firstValueFrom(assetService.getTenantSites());

    expect(actual).toEqual([]);
    expect(deviceRepository.getTenantDevices).toHaveBeenCalled();
  });

  it('should return empty array when no tenant devices are sites', async () => {
    const { deviceRepository, assetService } = setup();
    const devices = PortfolioMother.realPortfolio().devices;

    const nonSiteDevices = [
      { ...devices[0], type: 'WindTurbine' as DeviceType },
      { ...devices[1], type: 'Meteo' as DeviceType },
    ];
    deviceRepository.getTenantDevices.mockReturnValue(of(nonSiteDevices));

    const actual = await firstValueFrom(assetService.getTenantSites());

    expect(actual).toEqual([]);
    expect(deviceRepository.getTenantDevices).toHaveBeenCalled();
  });

  it('should return tenant GUs when sites have GU children', async () => {
    const { deviceRepository, assetService } = setup();
    const devices = PortfolioMother.realPortfolio().devices;

    const siteWithGUs = {
      ...devices[0],
      children: [
        {
          ...devices[0].children[0],
          type: 'WindTurbine' as DeviceType,
        },
        {
          ...devices[0].children[0],
          type: 'Meteo' as DeviceType,
        },
      ],
    };

    deviceRepository.getTenantDevices.mockReturnValue(of([siteWithGUs]));

    const actual = await firstValueFrom(assetService.getTenantGus());

    expect(actual.length).toBe(1);
    expect(actual[0].children?.length).toBe(1);
    expect(actual[0].children?.[0].type).toBe('WindTurbine');
    expect(deviceRepository.getTenantDevices).toHaveBeenCalled();
  });

  it('should return tenant sites with empty children when no GU children exist', async () => {
    const { deviceRepository, assetService } = setup();
    const devices = PortfolioMother.realPortfolio().devices;

    const siteWithoutGUs = {
      ...devices[0],
      children: [
        {
          ...devices[0].children[0],
          type: 'Meteo' as DeviceType,
        },
      ],
    };

    deviceRepository.getTenantDevices.mockReturnValue(of([siteWithoutGUs]));

    const actual = await firstValueFrom(assetService.getTenantGus());

    expect(actual.length).toBe(1);
    expect(actual[0].children?.length).toBe(0);
    expect(deviceRepository.getTenantDevices).toHaveBeenCalled();
  });

  it('should handle empty children in tenant sites', async () => {
    const { deviceRepository, assetService } = setup();
    const devices = PortfolioMother.realPortfolio().devices;

    const siteWithEmptyChildren1 = {
      ...devices[0],
      children: [],
    };

    const siteWithEmptyChildren2 = {
      ...devices[0],
      children: [],
    };

    deviceRepository.getTenantDevices.mockReturnValue(
      of([siteWithEmptyChildren1, siteWithEmptyChildren2]),
    );

    const actual = await firstValueFrom(assetService.getTenantGus());

    expect(actual.length).toBe(2);
    expect(actual[0].children).toEqual([]);
    expect(actual[1].children).toEqual([]);
    expect(deviceRepository.getTenantDevices).toHaveBeenCalled();
  });

  it('should return GU assets when path exists and has GU children', async () => {
    const { deviceRepository, assetService } = setup();
    const devices = PortfolioMother.realPortfolio().devices;

    const deviceWithGUChildren = {
      ...devices[0],
      children: [
        {
          ...devices[0].children[0],
          type: 'WindTurbine' as DeviceType,
        },
        {
          ...devices[0].children[0],
          type: 'Inverter' as DeviceType,
        },
        {
          ...devices[0].children[0],
          type: 'Meteo' as DeviceType,
        },
      ],
    };

    deviceRepository.getDeviceByPath.mockReturnValue(
      of([deviceWithGUChildren]),
    );

    const actual = await firstValueFrom(assetService.getAssetGus('test-path'));

    expect(actual?.length).toBe(2);
    expect(actual?.[0].type).toBe('WindTurbine');
    expect(actual?.[1].type).toBe('Inverter');
    expect(deviceRepository.getDeviceByPath).toHaveBeenCalledWith('test-path');
  });

  it('should return empty array when path exists but has no GU children', async () => {
    const { deviceRepository, assetService } = setup();
    const devices = PortfolioMother.realPortfolio().devices;

    const deviceWithNoGUChildren = {
      ...devices[0],
      children: [
        {
          ...devices[0].children[0],
          type: 'Meteo' as DeviceType,
        },
      ],
    };

    deviceRepository.getDeviceByPath.mockReturnValue(
      of([deviceWithNoGUChildren]),
    );

    const actual = await firstValueFrom(assetService.getAssetGus('test-path'));

    expect(actual).toEqual([]);
    expect(deviceRepository.getDeviceByPath).toHaveBeenCalledWith('test-path');
  });

  it('should return empty array when path does not exist', async () => {
    const { deviceRepository, assetService } = setup();
    deviceRepository.getDeviceByPath.mockReturnValue(of([]));

    const actual = await firstValueFrom(
      assetService.getAssetGus('non-existent-path'),
    );

    expect(actual).toEqual([]);
    expect(deviceRepository.getDeviceByPath).toHaveBeenCalledWith(
      'non-existent-path',
    );
  });
});

function setup() {
  const deviceRepository = mock<DeviceRepository>();
  return {
    deviceRepository,
    assetService: new AssetService(deviceRepository),
  };
}
