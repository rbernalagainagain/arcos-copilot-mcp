import { resourceReducer } from './resource';
import { ResourceDtoMother } from './resource-dto.mother';

describe('resourceReducer', () => {
  it('should throw an error when asset reference is missing', () => {
    expect(() => resourceReducer([])).toThrow('Asset reference is required');
  });

  it('should return null when input array is empty', () => {
    const result = resourceReducer([], ResourceDtoMother.pvSiteAssetReference());
    expect(result).toBeNull();
  });

  it('should return null when resource measure is missing', () => {
    const result = resourceReducer(
      [{ ...ResourceDtoMother.irradianceMock(), measure: 'SomeOtherMeasure' }],
      ResourceDtoMother.pvSiteAssetReference()
    );
    expect(result).toBeNull();
  });

  it('should return null when resource value is not valid', () => {
    const result = resourceReducer(
      [ResourceDtoMother.irradianceInvalidMock()],
      ResourceDtoMother.pvSiteAssetReference()
    );
    expect(result).toBeNull();
  });

  it('should return Irradiance measure for PVSite', () => {
    const result = resourceReducer(
      [ResourceDtoMother.irradianceMock()],
      ResourceDtoMother.pvSiteAssetReference()
    );
    expect(result).toEqual({
      assetPath: 'path/to/pv-site',
      ts: ResourceDtoMother.dateNow,
      progress: 0,
      q: 0,
      measure: 'Irradiance',
      value: '800',
    });
  });

  it('should return Irradiance measure for TSolarSite', () => {
    const result = resourceReducer(
      [ResourceDtoMother.irradianceMock()],
      ResourceDtoMother.tSolarSiteAssetReference()
    );
    expect(result).toEqual({
      assetPath: 'path/to/pv-site',
      ts: ResourceDtoMother.dateNow,
      progress: 0,
      q: 0,
      measure: 'Irradiance',
      value: '800',
    });
  });

  it('should return Irradiance measure for Inverter', () => {
    const result = resourceReducer(
      [ResourceDtoMother.irradianceMock()],
      ResourceDtoMother.inverterAssetReference()
    );
    expect(result).toEqual({
      assetPath: 'path/to/pv-site',
      ts: ResourceDtoMother.dateNow,
      progress: 0,
      q: 0,
      measure: 'Irradiance',
      value: '800',
    });
  });

  it('should return WindSpeed measure for WindSite', () => {
    const result = resourceReducer(
      [ResourceDtoMother.windSpeedMock()],
      ResourceDtoMother.windSiteAssetReference()
    );
    expect(result).toEqual({
      assetPath: 'path/to/wind-site',
      ts: ResourceDtoMother.dateNow,
      progress: 0,
      q: 0,
      measure: 'WindSpeed',
      value: '15',
    });
  });

  it('should return WindSpeed measure for WindTurbine', () => {
    const result = resourceReducer(
      [ResourceDtoMother.windSpeedMock()],
      ResourceDtoMother.windTurbineAssetReference()
    );
    expect(result).toEqual({
      assetPath: 'path/to/wind-site',
      ts: ResourceDtoMother.dateNow,
      progress: 0,
      q: 0,
      measure: 'WindSpeed',
      value: '15',
    });
  });

  it('should return RiverFlow measure for HydroSite', () => {
    const result = resourceReducer(
      [ResourceDtoMother.riverFlowMock()],
      ResourceDtoMother.hydroSiteAssetReference()
    );
    expect(result).toEqual({
      assetPath: 'path/to/hydro-site',
      ts: ResourceDtoMother.dateNow,
      progress: 0,
      q: 0,
      measure: 'RiverFlow',
      value: '500',
    });
  });

  it('should return TurbineFlow measure for HydroTurbine', () => {
    const result = resourceReducer(
      [ResourceDtoMother.turbineFlowMock()],
      ResourceDtoMother.hydroTurbineAssetReference()
    );
    expect(result).toEqual({
      assetPath: 'path/to/hydro-turbine',
      ts: ResourceDtoMother.dateNow,
      progress: 0,
      q: 0,
      measure: 'TurbineFlow',
      value: '300',
    });
  });

  it('should throw an error for unsupported asset type', () => {
    expect(() =>
      resourceReducer(
        [ResourceDtoMother.irradianceMock()],
        ResourceDtoMother.unsupportedAssetReference()
      )
    ).toThrow('Unsupported asset type: Analyzer');
  });

  it('should handle decimal values with commas correctly', () => {
    const result = resourceReducer(
      [ResourceDtoMother.irradianceWithCommaMock()],
      ResourceDtoMother.pvSiteAssetReference()
    );
    expect(result).toEqual({
      assetPath: 'path/to/pv-site',
      ts: ResourceDtoMother.dateNow,
      progress: 0,
      q: 0,
      measure: 'Irradiance',
      value: '800.5',
    });
  });

  it('should preserve properties from the original dto', () => {
    // Create a custom dto with specific values
    const customDto = {
      assetPath: 'custom/path',
      ts: 1234567890,
      progress: 50,
      q: 75,
      measure: 'Irradiance',
      value: '900',
    };

    const result = resourceReducer(
      [customDto],
      ResourceDtoMother.pvSiteAssetReference()
    );

    expect(result).toEqual({
      assetPath: 'custom/path',
      ts: 1234567890,
      progress: 50,
      q: 75,
      measure: 'Irradiance',
      value: '900',
    });
  });
});
