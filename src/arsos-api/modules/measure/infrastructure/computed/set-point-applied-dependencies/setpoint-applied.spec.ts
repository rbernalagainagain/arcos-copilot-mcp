import { setpointAppliedReducer } from './setpoint-applied';
import { SetpointAppliedDtoMother } from './setpoint-applied-dto.mother';

describe('setpointAppliedReducer', () => {
  it('should return null when SetpointApplied is missing', () => {
    const result = setpointAppliedReducer([
      SetpointAppliedDtoMother.setpointReceivedMock(),
      SetpointAppliedDtoMother.setpointMotiveMock(),
      SetpointAppliedDtoMother.setpointReferenceMock(),
      SetpointAppliedDtoMother.activePowerMock(),
    ]);

    expect(result).toBeNull();
  });

  it('should return correct SetpointAppliedMeasureItem when all inputs are valid', () => {
    const setpointApplied = SetpointAppliedDtoMother.setpointAppliedMock(100);
    const setpointReceived = SetpointAppliedDtoMother.setpointReceivedMock(80);
    const setpointMotive = SetpointAppliedDtoMother.setpointMotiveMock(1);
    const setpointReference =
      SetpointAppliedDtoMother.setpointReferenceMock(120);
    const activePower = SetpointAppliedDtoMother.activePowerMock(90);

    const result = setpointAppliedReducer([
      setpointApplied,
      setpointReceived,
      setpointMotive,
      setpointReference,
      activePower,
    ]);

    expect(result).toEqual({
      assetPath: 'path',
      ts: SetpointAppliedDtoMother.dateNow,
      progress: 0,
      q: 0,
      measure: 'SetpointApplied',
      value: {
        setpointApplied: 100,
        setpointReceived: 80,
        setpointMotive: 1,
        setpointReference: 120,
        activePower: 90,
      },
    });
  });

  it('should handle missing optional inputs correctly', () => {
    const setpointApplied = SetpointAppliedDtoMother.setpointAppliedMock(100);

    const result = setpointAppliedReducer([setpointApplied]);

    expect(result).toEqual({
      assetPath: 'path',
      ts: SetpointAppliedDtoMother.dateNow,
      progress: 0,
      q: 0,
      measure: 'SetpointApplied',
      value: {
        setpointApplied: 100,
        setpointReceived: null,
        setpointMotive: null,
        setpointReference: null,
        activePower: null,
      },
    });
  });

  it('should handle nullish values correctly', () => {
    const setpointApplied =
      SetpointAppliedDtoMother.setpointAppliedWithNullValuesMock();

    const result = setpointAppliedReducer([setpointApplied]);

    expect(result).toEqual({
      assetPath: undefined,
      ts: undefined,
      progress: undefined,
      q: undefined,
      measure: 'SetpointApplied',
      value: {
        setpointApplied: 100,
        setpointReceived: null,
        setpointMotive: null,
        setpointReference: null,
        activePower: null,
      },
    });
  });
});
