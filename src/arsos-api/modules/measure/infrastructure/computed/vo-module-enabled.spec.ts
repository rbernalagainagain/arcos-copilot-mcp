import { voModuleEnabled } from './vo-module-enabled';
import { VoModuleEnabledDtoMother } from './vo-module-enabled-dto.mother';

describe('voModuleEnabled', () => {
  it('should return null when VOModuleEnabled is missing', () => {
    const result = voModuleEnabled([]);
    expect(result).toBeNull();
  });

  it('should return null when VOModuleEnabled is not valid', () => {
    const result = voModuleEnabled([
      VoModuleEnabledDtoMother.voModuleEnabledInvalidMock(),
    ]);
    expect(result).toBeNull();
  });

  it('should return true when VOModuleEnabled value is >= 1', () => {
    const result = voModuleEnabled([
      VoModuleEnabledDtoMother.voModuleEnabledMock(1),
    ]);
    expect(result?.value).toBe(true);
  });

  it('should return false when VOModuleEnabled value is < 1', () => {
    const result = voModuleEnabled([
      VoModuleEnabledDtoMother.voModuleEnabledMock(0),
    ]);
    expect(result?.value).toBe(false);
  });

  it('should return a complete RatedPowerComposeMeasureItem with correct properties', () => {
    const result = voModuleEnabled([
      VoModuleEnabledDtoMother.voModuleEnabledMock(1),
    ]);
    expect(result).toEqual({
      assetPath: '',
      ts: null,
      progress: 0,
      q: 0,
      measure: 'voModuleEnabled',
      value: true,
    });
  });
});
