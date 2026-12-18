import { TestBed } from '@angular/core/testing';
import { Galaxy } from './galaxy';

describe('Galaxy', () => {
  let galaxy: Galaxy;

  beforeEach(() => {
    galaxy = TestBed.inject(Galaxy);
  });

  it('counts the planets', () => {
    const before = galaxy.planetCount();
    galaxy.addPlanet({ name: 'Zorion', type: 'Ice', climate: 'Frozen', resources: 10, hasLife: false });
    expect(galaxy.planetCount()).toBe(before + 1);
  });

  it('sums the resources', () => {
    const before = galaxy.totalResources();
    galaxy.addPlanet({ name: 'Zorion', type: 'Ice', climate: 'Frozen', resources: 10, hasLife: false });
    expect(galaxy.totalResources()).toBe(before + 10);
  });

  it('removes a planet', () => {
    const [first] = galaxy.planets();
    galaxy.removePlanet(first.id);
    expect(galaxy.planets().some((planet) => planet.id === first.id)).toBe(false);
  });
});
