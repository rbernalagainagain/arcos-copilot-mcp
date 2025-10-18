import { DependencyContainer } from './dependency-container';

describe('DependencyContainer', () => {
  it('should register a dependency', () => {
    const container = setup();
    container.register('foo', 'bar');

    expect(container.has('foo')).toBe(true);
  });

  it('should retrieve a dependency', () => {
    const container = setup();
    container.register('foo', 'bar');

    expect(container.get('foo')).toBe('bar');
  });

  it('should throw an error when retrieving a non-existent dependency', () => {
    const container = setup();

    expect(() => container.get('foo')).toThrow(
      'Instance with key foo not found',
    );
  });
});

function setup() {
  DependencyContainer.reset();
  return DependencyContainer.getInstance();
}
