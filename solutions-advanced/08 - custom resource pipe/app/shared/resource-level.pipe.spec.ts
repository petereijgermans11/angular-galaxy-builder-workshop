import { ResourceLevelPipe } from './resource-level.pipe';

describe('ResourceLevelPipe', () => {
  it.each([
    [0, 'Poor'], [49, 'Poor'], [50, 'Rich'],
    [79, 'Rich'], [80, 'Legendary'], [100, 'Legendary'],
  ])('maps %i resources to %s', (resources, expected) => {
    expect(new ResourceLevelPipe().transform(Number(resources))).toBe(expected);
  });
});
