import { srapReducer } from '../srap';
import { SrapDtoMother } from './srap-dto.mother';
import { SrapValue } from '../../../domain/srap/srap-value';

describe('srapReducer', () => {
  it('should return null timestamp when dtos array is empty', () => {
    const result = srapReducer([], SrapDtoMother.assetReferenceMock());

    expect(result?.ts).toBeNull();
  });
  it('should return null when assetReference is missing', () => {
    const result = srapReducer([
      SrapDtoMother.connectedWithDDMock(),
      SrapDtoMother.srapPreselectionRequestMock(),
    ]);

    expect(result).toBeNull();
  });

  it('should return NO_SRAP when ConnectedWithDD is not numeric', () => {
    const result = srapReducer([
      SrapDtoMother.connectedWithDDInvalidMock(),
      SrapDtoMother.srapPreselectionRequestMock(),
    ], SrapDtoMother.assetReferenceMock());

    expect(result?.value).toBe(SrapValue.NO_SRAP);
  });

  it('should return NO_COMMUNICATION when ConnectedWithDD is 0', () => {
    const result = srapReducer([
      SrapDtoMother.connectedWithDDMock(0),
      SrapDtoMother.srapPreselectionRequestMock(),
    ], SrapDtoMother.assetReferenceMock());

    expect(result?.value).toBe(SrapValue.NO_COMMUNICATION);
  });

  it('should return NO_REGULATION when SRAP_PreselectionRequest is 0', () => {
    const result = srapReducer([
      SrapDtoMother.connectedWithDDMock(1),
      SrapDtoMother.srapPreselectionRequestMock(0),
    ], SrapDtoMother.assetReferenceMock());

    expect(result?.value).toBe(SrapValue.NO_REGULATION);
  });

  it('should return FAST_REGULATION when SRAP_FastCurtailmentRequest is 1', () => {
    const result = srapReducer([
      SrapDtoMother.connectedWithDDMock(1),
      SrapDtoMother.srapPreselectionRequestMock(1),
      SrapDtoMother.srapFastCurtailmentRequestMock(1),
    ], SrapDtoMother.assetReferenceMock());

    expect(result?.value).toBe(SrapValue.FAST_REGULATION);
  });

  it('should return MEDIUM_REGULATION when SRAP_MediumCurtailmentRequest is 1', () => {
    const result = srapReducer([
      SrapDtoMother.connectedWithDDMock(1),
      SrapDtoMother.srapPreselectionRequestMock(1),
      SrapDtoMother.srapFastCurtailmentRequestMock(0),
      SrapDtoMother.srapMediumCurtailmentRequestMock(1),
    ], SrapDtoMother.assetReferenceMock());

    expect(result?.value).toBe(SrapValue.MEDIUM_REGULATION);
  });

  it('should return SLOW_REGULATION when SRAP_SlowCurtailmentRequest is 1', () => {
    const result = srapReducer([
      SrapDtoMother.connectedWithDDMock(1),
      SrapDtoMother.srapPreselectionRequestMock(1),
      SrapDtoMother.srapFastCurtailmentRequestMock(0),
      SrapDtoMother.srapMediumCurtailmentRequestMock(0),
      SrapDtoMother.srapSlowCurtailmentRequestMock(1),
    ], SrapDtoMother.assetReferenceMock());

    expect(result?.value).toBe(SrapValue.SLOW_REGULATION);
  });

  it('should return PRESELECTED when all curtailment requests are 0', () => {
    const result = srapReducer([
      SrapDtoMother.connectedWithDDMock(1),
      SrapDtoMother.srapPreselectionRequestMock(1),
      SrapDtoMother.srapFastCurtailmentRequestMock(0),
      SrapDtoMother.srapMediumCurtailmentRequestMock(0),
      SrapDtoMother.srapSlowCurtailmentRequestMock(0),
    ], SrapDtoMother.assetReferenceMock());

    expect(result?.value).toBe(SrapValue.PRESELECTED);
  });

  it('should correctly determine the latest timestamp', () => {
    const result = srapReducer([
      SrapDtoMother.connectedWithDDMock(),
      SrapDtoMother.srapPreselectionRequestMock(),
      SrapDtoMother.measureWithLaterTimestampMock(),
    ], SrapDtoMother.assetReferenceMock());

    expect(result?.ts).toBe(SrapDtoMother.dateNow + 1000);
  });

  it('should return a complete SrapMeasureItem with correct properties', () => {
    const asset = SrapDtoMother.assetReferenceMock();

    const result = srapReducer([
      SrapDtoMother.connectedWithDDMock(1),
      SrapDtoMother.srapPreselectionRequestMock(1),
    ], asset);

    expect(result).toEqual({
      assetPath: asset.path,
      measure: 'srap',
      progress: 100,
      q: 1,
      ts: SrapDtoMother.dateNow,
      value: SrapValue.PRESELECTED,
    });
  });
});
