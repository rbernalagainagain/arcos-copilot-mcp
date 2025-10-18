import { ratedPower } from './rated-power';
import { RatedPowerDtoMother } from './rated-power-dto.mother';

describe('ratedPower', () => {
  it('should return null when asset.ratedPower is undefined', () => {
    const result = ratedPower([], RatedPowerDtoMother.assetReferenceWithoutRatedPowerMock());
    expect(result).toBeNull();
  });

  it('should return null when asset.ratedPower is null', () => {
    const result = ratedPower([], RatedPowerDtoMother.assetReferenceWithNullRatedPowerMock());
    expect(result).toBeNull();
  });

  it('should return correct RatedPowerComposeMeasureItem when asset.ratedPower is valid', () => {
    const asset = RatedPowerDtoMother.assetReferenceWithRatedPowerMock(100);

    const result = ratedPower([], asset);

    expect(result).toEqual({
      assetPath: '',
      ts: null,
      progress: 0,
      q: 0,
      measure: 'ratedPower',
      value: 100,
    });
  });

  it('should return correct RatedPowerComposeMeasureItem with zero value', () => {
    const asset = RatedPowerDtoMother.assetReferenceWithRatedPowerMock(0);

    const result = ratedPower([], asset);

    expect(result).toEqual({
      assetPath: '',
      ts: null,
      progress: 0,
      q: 0,
      measure: 'ratedPower',
      value: 0,
    });
  });
});
