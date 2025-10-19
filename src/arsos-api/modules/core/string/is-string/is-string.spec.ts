import { isString } from './is-string';

describe('isString', () => {
  it('should return true for non-empty strings', () => {
    const value = 'hello';

    const result = isString(value);

    expect(result).toBe(true);
  });

  it('should return true for string with spaces', () => {
    const value = 'hello world';

    const result = isString(value);

    expect(result).toBe(true);
  });

  it('should return true for string with numbers', () => {
    const value = '123';

    const result = isString(value);

    expect(result).toBe(true);
  });

  it('should return false for empty strings', () => {
    const value = '';

    const result = isString(value);

    expect(result).toBe(false);
  });

  it('should return false for strings with only whitespace', () => {
    const value = '   ';

    const result = isString(value);

    expect(result).toBe(false);
  });

  it('should return false for arrays', () => {
    const value = ['a', 'b', 'c'];

    const result = isString(value);

    expect(result).toBe(false);
  });

  it('should return false for null', () => {
    const value = null;

    const result = isString(value);

    expect(result).toBe(false);
  });

  it('should return false for undefined', () => {
    const value = undefined;

    const result = isString(value);

    expect(result).toBe(false);
  });

  it('should return false for boolean values', () => {
    const value = true;

    const result = isString(value);

    expect(result).toBe(false);
  });

  it('should return false for numbers', () => {
    const value = 42;

    const result = isString(value);

    expect(result).toBe(false);
  });

  it('should return false for objects', () => {
    const value = { key: 'value' };

    const result = isString(value);

    expect(result).toBe(false);
  });
});
