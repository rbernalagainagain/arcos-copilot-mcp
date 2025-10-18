import { BehaviorSubject, firstValueFrom } from 'rxjs';
import { StoreLocal } from './store.local';
import { take, toArray } from 'rxjs/operators';

describe('StoreLocal', () => {
  it('should initialize with the initial state', () => {
    const { testStore, initialState } = setup();

    expect(testStore.value()).toEqual(initialState);
  });

  it('should return an observable of the state when calling get()', async () => {
    const { testStore, initialState } = setup();

    const state = await firstValueFrom(testStore.get().pipe(take(1)));

    expect(state).toEqual(initialState);
  });

  it('should update the state when calling set()', () => {
    const { testStore } = setup();
    const newState = { name: 'New Name', age: 30 };

    testStore.set(newState);

    expect(testStore.value()).toEqual(newState);
  });

  it('should emit on getAfterChanged() only after state has changed', async () => {
    const { testStore } = setup();
    const newState = { name: 'New Name', age: 30 };
    const stateChanges = testStore.getAfterChanged().pipe(take(1), toArray());

    testStore.set(newState);

    const result = await firstValueFrom(stateChanges);
    expect(result).toHaveLength(1);
    expect(result[0]).toEqual(newState);
  });

  it('should not emit on getAfterChanged() before state has changed', async () => {
    const { testStore } = setup();
    let emitted = false;

    testStore.getAfterChanged().subscribe(() => {
      emitted = true;
    });

    await new Promise((resolve) => setTimeout(resolve, 50));

    expect(emitted).toBe(false);
  });

  it('should update partial state when calling patch()', () => {
    const { testStore, initialState } = setup();
    const partialState = { age: 30 };

    testStore.patch(partialState);

    expect(testStore.value()).toEqual({ ...initialState, ...partialState });
  });

  it('should return the current state value when calling value()', () => {
    const { testStore, initialState } = setup();

    const value = testStore.value();

    expect(value).toEqual(initialState);
  });

  it('should complete the state stream when calling complete()', () => {
    const { testStore } = setup();
    const completeSpy = jest.spyOn(testStore.getState(), 'complete');

    testStore.complete();

    expect(completeSpy).toHaveBeenCalled();
  });

  it('should emit an error on the state stream when calling error()', () => {
    const { testStore } = setup();
    const errorSpy = jest.spyOn(testStore.getState(), 'error');
    const testError = new Error('Test error');

    testStore.error(testError);

    expect(errorSpy).toHaveBeenCalledWith(testError);
  });

  it('should return the BehaviorSubject when calling getState()', () => {
    const { testStore } = setup();

    const state = testStore.getState();

    expect(state).toBeInstanceOf(BehaviorSubject);
    expect(state.getValue()).toEqual(testStore.value());
  });

  it('should reset the state to initial state when calling reset()', () => {
    const { testStore, initialState } = setup();
    const newState = { name: 'New Name', age: 30 };
    testStore.set(newState);

    testStore.reset();

    expect(testStore.value()).toEqual(initialState);
  });

  it('should mark state as changed when calling set()', () => {
    const { testStore } = setup();
    const newState = { name: 'New Name', age: 30 };
    const hasChangedSpy = jest.spyOn(testStore['hasChangedSubject'], 'next');

    testStore.set(newState);

    expect(hasChangedSpy).toHaveBeenCalledWith(true);
  });

  it('should mark state as changed when calling patch()', () => {
    const { testStore } = setup();
    const partialState = { age: 30 };
    const hasChangedSpy = jest.spyOn(testStore['hasChangedSubject'], 'next');

    testStore.patch(partialState);

    expect(hasChangedSpy).toHaveBeenCalledWith(true);
  });
});

interface TestState {
  name: string;
  age: number;
}

class TestStore extends StoreLocal<TestState> {
  constructor(initialState: TestState) {
    super(initialState);
  }
}

function setup() {
  const initialState: TestState = { name: 'Test', age: 25 };
  const testStore = new TestStore(initialState);

  return {
    initialState,
    testStore,
  };
}
