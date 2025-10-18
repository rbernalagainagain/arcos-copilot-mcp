import { MeasureItemDto } from '../../measure-item-dto';

export class HmiStatusDtoMother {
  static dateNow = Date.now();

  static cS_CommStateMock(): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'CS_CommState',
      value: true,
    };
  }

  static cS_StatusFlagsMock(value = 1): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow,
      progress: 0,
      q: 0,
      measure: 'CS_StatusFlags',
      value,
    };
  }

  // Available → Flags: 1 (available)
  static cS_StatusFlagsAvailableMock(): MeasureItemDto {
    return this.cS_StatusFlagsMock(1);
  }

  // Regulation → Flags: 65 (curtailment + available)
  static cS_StatusFlagsRegulationMock(): MeasureItemDto {
    return this.cS_StatusFlagsMock(65);
  }

  // Maintenance → Flags: 44 (maintenance + manualstop + stop)
  static cS_StatusFlagsMaintenanceMock(): MeasureItemDto {
    return this.cS_StatusFlagsMock(44);
  }

  // ManualStop → Flags: 12 (manualstop + stop)
  static cS_StatusFlagsManualStopMock(): MeasureItemDto {
    return this.cS_StatusFlagsMock(12);
  }

  // Warning → Flags: 3 (warning + available)
  static cS_StatusFlagsWarningMock(): MeasureItemDto {
    return this.cS_StatusFlagsMock(3);
  }

  // Error → Flags: 16 (error + stop)
  static cS_StatusFlagsErrorMock(): MeasureItemDto {
    return this.cS_StatusFlagsMock(16);
  }

  // Grid → Flags: 128 (grid + stop)
  static cS_StatusFlagsGridMock(): MeasureItemDto {
    return this.cS_StatusFlagsMock(128);
  }

  // Comm → Flags: 0 (noinfo — all flags clear)
  static cS_StatusFlagsCommMock(): MeasureItemDto {
    return this.cS_StatusFlagsMock(0);
  }

  // Meteo → Flags: 256 (meteo)
  static cS_StatusFlagsMeteoMock(): MeasureItemDto {
    return this.cS_StatusFlagsMock(256);
  }

  // TsoRegulationRequest → Flags: 1024 (setpointtso)
  static cS_StatusFlagsTsoRegulationRequestMock(): MeasureItemDto {
    return this.cS_StatusFlagsMock(1024);
  }

  // Stop → Flags: 4 (stop)
  static cS_StatusFlagsStopMock(): MeasureItemDto {
    return this.cS_StatusFlagsMock(4);
  }

  // Nocturne → Flags: 2048 (nocturne)
  static cS_StatusFlagsNocturneMock(): MeasureItemDto {
    return this.cS_StatusFlagsMock(2048);
  }

  // NonCompliance → Flags: 4096 (noncompliantregulation)
  static cS_StatusFlagsNonComplianceMock(): MeasureItemDto {
    return this.cS_StatusFlagsMock(4096);
  }

  // CommChecker → Flags: 512 (commchecker)
  static cS_StatusFlagsCommCheckerMock(): MeasureItemDto {
    return this.cS_StatusFlagsMock(512);
  }

  // CS_CommState with null/undefined values to test nullish coalescing
  static cS_StatusFlagsNullMock(): MeasureItemDto {
    return {
      assetPath: undefined,
      ts: undefined,
      progress: undefined,
      q: undefined,
      measure: 'CS_CommState',
      value: true,
    };
  }

  // CS_CommState with old timestamp (inactive)
  static cS_CommStateInactiveMock(): MeasureItemDto {
    return {
      assetPath: 'path',
      ts: this.dateNow - 6 * 60 * 1000, // 6 minutes old (exceeds the 5 minute timeout)
      progress: 0,
      q: 0,
      measure: 'CS_CommState',
      value: true,
    };
  }
}
