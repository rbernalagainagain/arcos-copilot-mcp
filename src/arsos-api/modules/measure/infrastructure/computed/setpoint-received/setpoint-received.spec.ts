import { setpointReceivedReducer } from './setpoint-received';
import { SetpointReceivedDtoMother } from './setpoint-received-dto.mother';

describe('setpointReceivedReducer', () => {
  it('should return null when input array is empty', () => {
    const result = setpointReceivedReducer([]);
    expect(result).toBeNull();
  });

  it('should return null when SetpointReceived is missing', () => {
    const result = setpointReceivedReducer([
      SetpointReceivedDtoMother.setpointMotiveMock(),
      SetpointReceivedDtoMother.setpointAppliedMock(),
    ]);
    expect(result).toBeNull();
  });

  it('should return null when SetpointReceived value is not a number', () => {
    const result = setpointReceivedReducer([
      SetpointReceivedDtoMother.setpointReceivedInvalidMock(),
      SetpointReceivedDtoMother.setpointMotiveMock(),
      SetpointReceivedDtoMother.setpointAppliedMock(),
    ]);
    expect(result).toBeNull();
  });

  it('should correctly combine SetpointReceived, SetpointMotive, and SetpointApplied values', () => {
    const result = setpointReceivedReducer([
      SetpointReceivedDtoMother.setpointReceivedMock(100),
      SetpointReceivedDtoMother.setpointMotiveMock(80),
      SetpointReceivedDtoMother.setpointAppliedMock(90),
    ]);
    expect(result).toEqual({
      assetPath: 'path',
      ts: SetpointReceivedDtoMother.dateNow,
      progress: 0,
      q: 0,
      measure: 'setpointReceived',
      value: {
        setpointReceived: {
          ...SetpointReceivedDtoMother.setpointReceivedMock(100),
        },
        setpointMotive: {
          ...SetpointReceivedDtoMother.setpointMotiveMock(80),
        },
        setpointApplied: {
          ...SetpointReceivedDtoMother.setpointAppliedMock(90),
        },
      },
    });
  });

  it('should handle decimal values correctly', () => {
    const result = setpointReceivedReducer([
      SetpointReceivedDtoMother.setpointReceivedMock(100.5),
      SetpointReceivedDtoMother.setpointMotiveMock(80.5),
      SetpointReceivedDtoMother.setpointAppliedMock(90.5),
    ]);
    expect(result).toEqual({
      assetPath: 'path',
      ts: SetpointReceivedDtoMother.dateNow,
      progress: 0,
      q: 0,
      measure: 'setpointReceived',
      value: {
        setpointReceived: {
          ...SetpointReceivedDtoMother.setpointReceivedMock(100.5),
        },
        setpointMotive: {
          ...SetpointReceivedDtoMother.setpointMotiveMock(80.5),
        },
        setpointApplied: {
          ...SetpointReceivedDtoMother.setpointAppliedMock(90.5),
        },
      },
    });
  });

  it('should preserve properties from the SetpointReceived dto', () => {
    const customSetpointReceivedDto = {
      ...SetpointReceivedDtoMother.setpointReceivedMock(200),
      assetPath: 'custom/path',
      ts: 1234567890,
      progress: 50,
      q: 75,
    };

    const result = setpointReceivedReducer([
      customSetpointReceivedDto,
      SetpointReceivedDtoMother.setpointMotiveMock(),
      SetpointReceivedDtoMother.setpointAppliedMock(),
    ]);

    expect(result).toEqual({
      assetPath: 'custom/path',
      ts: 1234567890,
      progress: 50,
      q: 75,
      measure: 'setpointReceived',
      value: {
        setpointReceived: {
          ...customSetpointReceivedDto,
        },
        setpointMotive: {
          ...SetpointReceivedDtoMother.setpointMotiveMock(),
        },
        setpointApplied: {
          ...SetpointReceivedDtoMother.setpointAppliedMock(),
        },
      },
    });
  });

  it('should handle zero values correctly', () => {
    const result = setpointReceivedReducer([
      SetpointReceivedDtoMother.setpointReceivedMock(0),
      SetpointReceivedDtoMother.setpointMotiveMock(0),
      SetpointReceivedDtoMother.setpointAppliedMock(0),
    ]);
    expect(result).toEqual({
      assetPath: 'path',
      ts: SetpointReceivedDtoMother.dateNow,
      progress: 0,
      q: 0,
      measure: 'setpointReceived',
      value: {
        setpointReceived: {
          ...SetpointReceivedDtoMother.setpointReceivedMock(0),
        },
        setpointMotive: {
          ...SetpointReceivedDtoMother.setpointMotiveMock(0),
        },
        setpointApplied: {
          ...SetpointReceivedDtoMother.setpointAppliedMock(0),
        },
      },
    });
  });
});
