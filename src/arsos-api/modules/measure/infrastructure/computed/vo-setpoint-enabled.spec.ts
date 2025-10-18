import { voSetpointEnabled } from './vo-setpoint-enabled';
import { VoSetpointEnabledDtoMother } from './vo-setpoint-enabled-dto.mother';

describe('voSetpointEnabled', () => {
  it('should return null when VOSetpointEnabled is missing', () => {
    const result = voSetpointEnabled([]);
    expect(result).toBeNull();
  });

  it('should return null when VOSetpointEnabled is not valid', () => {
    const result = voSetpointEnabled([
      VoSetpointEnabledDtoMother.voSetpointEnabledInvalidMock(),
    ]);
    expect(result).toBeNull();
  });

  it('should return true when VOSetpointEnabled value is >= 1', () => {
    const result = voSetpointEnabled([
      VoSetpointEnabledDtoMother.voSetpointEnabledMock(1),
    ]);
    expect(result?.value).toBe(true);
  });

  it('should return false when VOSetpointEnabled value is < 1', () => {
    const result = voSetpointEnabled([
      VoSetpointEnabledDtoMother.voSetpointEnabledMock(0),
    ]);
    expect(result?.value).toBe(false);
  });

  it('should return a complete RatedPowerComposeMeasureItem with correct properties', () => {
    const result = voSetpointEnabled([
      VoSetpointEnabledDtoMother.voSetpointEnabledMock(1),
    ]);
    expect(result).toEqual({
      assetPath: '',
      ts: null,
      progress: 0,
      q: 0,
      measure: 'voSetpointEnabled',
      value: true,
    });
  });
});
