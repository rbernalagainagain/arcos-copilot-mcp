import { mock } from 'jest-mock-extended';
import { LocalStorage } from './local-storage';

describe('LocalStorage', () => {
  it('should retrieve an item', () => {
    const { localStorage, storage } = setup();
    storage.getItem.mockReturnValueOnce('bar');

    const actual = localStorage.getItem('foo');

    expect(actual).toBe('bar');
    expect(storage.getItem).toHaveBeenCalledWith('foo');
    expect(storage.getItem).toHaveBeenCalledTimes(1);
  });

  it('should remove an item', () => {
    const { localStorage, storage } = setup();

    localStorage.removeItem('foo');

    expect(storage.removeItem).toHaveBeenCalledWith('foo');
    expect(storage.removeItem).toHaveBeenCalledTimes(1);
  });

  it('should store an item', () => {
    const { localStorage, storage } = setup();

    localStorage.setItem('foo', 'bar');

    expect(storage.setItem).toHaveBeenCalledWith('foo', 'bar');
    expect(storage.setItem).toHaveBeenCalledTimes(1);
  });

  it('should clear all items', () => {
    const { localStorage, storage } = setup();

    localStorage.clear();

    expect(storage.clear).toHaveBeenCalledTimes(1);
  });
});

function setup() {
  const storage = mock<Storage>();
  return {
    storage,
    localStorage: new LocalStorage(storage),
  };
}
