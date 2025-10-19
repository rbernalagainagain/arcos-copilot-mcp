import { GetInitialsPipe } from './get-initials.pipe';

describe('GetInitialsPipe', () => {
  let pipe: GetInitialsPipe;

  beforeEach(() => {
    pipe = new GetInitialsPipe();
  });

  it('create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it('should return initials for a single name', () => {
    expect(pipe.transform('John')).toBe('J');
  });

  it('should return initials for a full name', () => {
    expect(pipe.transform('John Doe')).toBe('JD');
  });

  it('should return just just two initials for a name with multiple words', () => {
    expect(pipe.transform('Jane Mary Doe')).toBe('JM');
  });

  it('should handle empty string', () => {
    expect(pipe.transform('')).toBe('');
  });

  it('should handle null input', () => {
    expect(pipe.transform(null as unknown as string)).toBe('');
  });

  it('should handle undefined input', () => {
    expect(pipe.transform(undefined as unknown as string)).toBe('');
  });

  it('should handle extra spaces between words', () => {
    expect(pipe.transform('  John   Doe  ')).toBe('JD');
  });

  it('should handle lowercase names', () => {
    expect(pipe.transform('john doe')).toBe('JD');
  });

  it('should handle mixed case names', () => {
    expect(pipe.transform('jOhN dOe')).toBe('JD');
  });
});
