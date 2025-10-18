import { yawMisalignmentReducer } from './yaw-misalignment';
import { YawMisalignmentDtoMother } from './yaw-misalignment-dto.mother';

describe('yawMisalignmentReducer', () => {
  it('should calculate yaw misalignment when all required measures are available', () => {
    const dtos = [
      YawMisalignmentDtoMother.nacelleDirectionMock(180),
      YawMisalignmentDtoMother.windDirectionMock(270),
    ];

    const result = yawMisalignmentReducer(dtos);

    expect(result).toEqual({
      assetPath: 'path',
      ts: YawMisalignmentDtoMother.dateNow,
      progress: 0,
      q: 0,
      measure: 'yawMisalignment',
      value: 90,
    });
  });

  it('should calculate yaw misalignment using yaw angle when nacelle direction is not available', () => {
    const dtos = [
      YawMisalignmentDtoMother.yawAngleMock(90),
      YawMisalignmentDtoMother.windDirectionMock(270),
    ];

    const result = yawMisalignmentReducer(dtos);

    expect(result).toEqual({
      assetPath: 'path',
      ts: YawMisalignmentDtoMother.dateNow,
      progress: 0,
      q: 0,
      measure: 'yawMisalignment',
      value: 180,
    });
  });

  it('should prioritize nacelle direction over yaw angle when both are available', () => {
    const dtos = [
      YawMisalignmentDtoMother.nacelleDirectionMock(180),
      YawMisalignmentDtoMother.yawAngleMock(90),
      YawMisalignmentDtoMother.windDirectionMock(270),
    ];

    const result = yawMisalignmentReducer(dtos);

    expect(result).toEqual({
      assetPath: 'path',
      ts: YawMisalignmentDtoMother.dateNow,
      progress: 0,
      q: 0,
      measure: 'yawMisalignment',
      value: 90,
    });
  });

  it('should return null when angle measure is not available', () => {
    const dtos = [YawMisalignmentDtoMother.windDirectionMock(270)];

    const result = yawMisalignmentReducer(dtos);

    expect(result).toBeNull();
  });

  it('should return null when wind direction is not available', () => {
    const dtos = [YawMisalignmentDtoMother.nacelleDirectionMock(180)];

    const result = yawMisalignmentReducer(dtos);

    expect(result).toBeNull();
  });

  it('should return null when angle measure has invalid numeric value', () => {
    const dtos = [
      YawMisalignmentDtoMother.nacelleDirectionInvalidMock(),
      YawMisalignmentDtoMother.windDirectionMock(270),
    ];

    const result = yawMisalignmentReducer(dtos);

    expect(result).toBeNull();
  });

  it('should return null when wind direction has invalid numeric value', () => {
    const dtos = [
      YawMisalignmentDtoMother.nacelleDirectionMock(180),
      YawMisalignmentDtoMother.windDirectionInvalidMock(),
    ];

    const result = yawMisalignmentReducer(dtos);

    expect(result).toBeNull();
  });

  it('should return null when no dtos are provided', () => {
    const result = yawMisalignmentReducer([]);

    expect(result).toBeNull();
  });

  it('should return null when dtos array is undefined', () => {
    const result = yawMisalignmentReducer(undefined as never);

    expect(result).toBeNull();
  });

  it('should return null when neither angle measure nor wind direction are found in dtos', () => {
    const dtos = [
      {
        assetPath: 'path',
        ts: Date.now(),
        progress: 0,
        q: 0,
        measure: 'SomeOtherMeasure',
        value: 100,
      },
    ];

    const result = yawMisalignmentReducer(dtos);

    expect(result).toBeNull();
  });

  it('should calculate correct misalignment for aligned angles', () => {
    const dtos = [
      YawMisalignmentDtoMother.nacelleDirectionMock(180),
      YawMisalignmentDtoMother.windDirectionMock(180),
    ];

    const result = yawMisalignmentReducer(dtos);

    expect(result?.value).toBe(0);
  });

  it('should calculate correct misalignment for perpendicular angles', () => {
    const dtos = [
      YawMisalignmentDtoMother.nacelleDirectionMock(0),
      YawMisalignmentDtoMother.windDirectionMock(90),
    ];

    const result = yawMisalignmentReducer(dtos);

    expect(result?.value).toBe(90);
  });
});
