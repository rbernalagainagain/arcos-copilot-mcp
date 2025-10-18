import { hmiStatusReducer } from './hmi-status';
import { HmiStatusDtoMother } from './hmi-status-dto.mother';

describe('hmiStatus', () => {
  it('should return null when CS_CommState is missing', () => {
    const result = hmiStatusReducer([]);
    expect(result).toBeNull();
  });

  it('should return null when CS_StatusFlags is missing and CS_CommState is inactive', () => {
    const result = hmiStatusReducer([HmiStatusDtoMother.cS_CommStateInactiveMock()]);
    expect(result).toBeNull();
  });

  it('should return available when CS_StatusFlags is not available and CS_CommState is true', () => {
    const result = hmiStatusReducer([HmiStatusDtoMother.cS_CommStateMock()]);
    expect(result).toEqual({
      assetPath: 'path',
      ts: HmiStatusDtoMother.dateNow,
      progress: 0,
      q: 0,
      measure: 'HMI_Status',
      value: 'available',
    });
  });

  it('should return status when CS_StatusFlags is available and CS_CommState is true', () => {
    const result = hmiStatusReducer([
      HmiStatusDtoMother.cS_CommStateMock(),
      HmiStatusDtoMother.cS_StatusFlagsMock(),
    ]);
    expect(result).toEqual({
      assetPath: 'path',
      ts: HmiStatusDtoMother.dateNow,
      progress: 0,
      q: 0,
      measure: 'HMI_Status',
      value: 'available',
    });
  });

  // Tests for each status flag mentioned in the issue description

  it('should return "available" when flag is 1 (Available)', () => {
    const result = hmiStatusReducer([
      HmiStatusDtoMother.cS_CommStateMock(),
      HmiStatusDtoMother.cS_StatusFlagsAvailableMock(),
    ]);
    expect(result?.value).toBe('available');
  });

  it('should return "commchecker" when flag is 512 (CommChecker)', () => {
    const result = hmiStatusReducer([
      HmiStatusDtoMother.cS_CommStateMock(),
      HmiStatusDtoMother.cS_StatusFlagsCommCheckerMock(),
    ]);
    expect(result?.value).toBe('commchecker');
  });

  it('should return "available,curtailment" when flag is 65 (Regulation)', () => {
    const result = hmiStatusReducer([
      HmiStatusDtoMother.cS_CommStateMock(),
      HmiStatusDtoMother.cS_StatusFlagsRegulationMock(),
    ]);
    expect(result?.value).toBe('available,curtailment');
  });

  it('should return "manualstop,maintenance" when flag is 44 (Maintenance)', () => {
    const result = hmiStatusReducer([
      HmiStatusDtoMother.cS_CommStateMock(),
      HmiStatusDtoMother.cS_StatusFlagsMaintenanceMock(),
    ]);
    expect(result?.value).toBe('manualstop,maintenance');
  });

  it('should return "manualstop" when flag is 12 (ManualStop)', () => {
    const result = hmiStatusReducer([
      HmiStatusDtoMother.cS_CommStateMock(),
      HmiStatusDtoMother.cS_StatusFlagsManualStopMock(),
    ]);
    expect(result?.value).toBe('manualstop');
  });

  it('should return "available,warning" when flag is 3 (Warning)', () => {
    const result = hmiStatusReducer([
      HmiStatusDtoMother.cS_CommStateMock(),
      HmiStatusDtoMother.cS_StatusFlagsWarningMock(),
    ]);
    expect(result?.value).toBe('available,warning');
  });

  it('should return "error" when flag is 16 (Error)', () => {
    const result = hmiStatusReducer([
      HmiStatusDtoMother.cS_CommStateMock(),
      HmiStatusDtoMother.cS_StatusFlagsErrorMock(),
    ]);
    expect(result?.value).toBe('error');
  });

  it('should return "grid" when flag is 128 (Grid)', () => {
    const result = hmiStatusReducer([
      HmiStatusDtoMother.cS_CommStateMock(),
      HmiStatusDtoMother.cS_StatusFlagsGridMock(),
    ]);
    expect(result?.value).toBe('grid');
  });

  it('should return "" when flag is 0 (Comm - all flags clear)', () => {
    const result = hmiStatusReducer([
      HmiStatusDtoMother.cS_CommStateMock(),
      HmiStatusDtoMother.cS_StatusFlagsCommMock(),
    ]);
    expect(result?.value).toBe('');
  });

  it('should return "weather" when flag is 256 (Meteo)', () => {
    const result = hmiStatusReducer([
      HmiStatusDtoMother.cS_CommStateMock(),
      HmiStatusDtoMother.cS_StatusFlagsMeteoMock(),
    ]);
    expect(result?.value).toBe('weather');
  });

  it('should return "setpointtso" when flag is 1024 (TsoRegulationRequest)', () => {
    const result = hmiStatusReducer([
      HmiStatusDtoMother.cS_CommStateMock(),
      HmiStatusDtoMother.cS_StatusFlagsTsoRegulationRequestMock(),
    ]);
    expect(result?.value).toBe('setpointtso');
  });

  it('should return "" when flag is 4 (Stop)', () => {
    const result = hmiStatusReducer([
      HmiStatusDtoMother.cS_CommStateMock(),
      HmiStatusDtoMother.cS_StatusFlagsStopMock(),
    ]);
    expect(result?.value).toBe('');
  });

  it('should return "nocturne" when flag is 2048 (Nocturne)', () => {
    const result = hmiStatusReducer([
      HmiStatusDtoMother.cS_CommStateMock(),
      HmiStatusDtoMother.cS_StatusFlagsNocturneMock(),
    ]);
    expect(result?.value).toBe('nocturne');
  });

  it('should return "noncompliance" when flag is 4096 (NonCompliance)', () => {
    const result = hmiStatusReducer([
      HmiStatusDtoMother.cS_CommStateMock(),
      HmiStatusDtoMother.cS_StatusFlagsNonComplianceMock(),
    ]);
    expect(result?.value).toBe('noncompliance');
  });
});
