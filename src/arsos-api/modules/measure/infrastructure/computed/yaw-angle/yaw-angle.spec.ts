import { yawAngleReducer } from './yaw-angle';
import { YawAngleDtoMother } from './yaw-angle-dto.mother';

describe('yawAngleReducer', () => {
  it('should return nacelle direction when it has a valid numeric value', () => {
    const dtos = [YawAngleDtoMother.nacelleDirectionMock(180)];

    const result = yawAngleReducer(dtos);

    expect(result).toEqual({
      assetPath: 'path',
      ts: YawAngleDtoMother.dateNow,
      progress: 0,
      q: 0,
      measure: 'yawAngle',
      value: 180,
    });
  });

  it('should return yaw angle when nacelle direction is not available but yaw angle has a valid numeric value', () => {
    const dtos = [YawAngleDtoMother.yawAngleMock(90)];

    const result = yawAngleReducer(dtos);

    expect(result).toEqual({
      assetPath: 'path',
      ts: YawAngleDtoMother.dateNow,
      progress: 0,
      q: 0,
      measure: 'yawAngle',
      value: 90,
    });
  });

  it('should prioritize nacelle direction over yaw angle when both are available', () => {
    const dtos = [
      YawAngleDtoMother.nacelleDirectionMock(180),
      YawAngleDtoMother.yawAngleMock(90),
    ];

    const result = yawAngleReducer(dtos);

    expect(result).toEqual({
      assetPath: 'path',
      ts: YawAngleDtoMother.dateNow,
      progress: 0,
      q: 0,
      measure: 'yawAngle',
      value: 180,
    });
  });

  it('should return null when neither nacelle direction nor yaw angle have valid numeric values', () => {
    const dtos = [
      YawAngleDtoMother.nacelleDirectionInvalidMock(),
      YawAngleDtoMother.yawAngleInvalidMock(),
    ];

    const result = yawAngleReducer(dtos);

    expect(result).toBeNull();
  });

  it('should return null when no dtos are provided', () => {
    const result = yawAngleReducer([]);

    expect(result).toBeNull();
  });

  it('should return null when dtos array is undefined', () => {
    const result = yawAngleReducer(undefined as never);

    expect(result).toBeNull();
  });

  it('should return null when neither measure is found in dtos', () => {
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

    const result = yawAngleReducer(dtos);

    expect(result).toBeNull();
  });
});
