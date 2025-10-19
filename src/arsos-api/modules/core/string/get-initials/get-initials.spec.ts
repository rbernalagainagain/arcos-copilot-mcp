import { getInitials } from './get-initials';

  

  describe('Get initials', () => {
    it('should return the initials of a string', () => {
      expect(getInitials('Hello World')).toBe('HW');
    });

    it('should return the initials of a string ignoring some words', () => {
      expect(getInitials('Hello World of Arsos', { ignoreWords: ['of'] })).toBe('HWA');
    });

    it('should return an empty string if the string is empty', () => {
      expect(getInitials('')).toBe('');
    });

    it('should return an empty string if the string is null', () => {
      expect(getInitials(null)).toBe('');
    });
  });
