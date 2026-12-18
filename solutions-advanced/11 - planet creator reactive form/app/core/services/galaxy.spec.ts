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

  it('counts the living worlds', () => {
    const before = galaxy.livingWorlds();
    galaxy.addPlanet({ name: 'Gaia', type: 'Terrestrial', climate: 'Lush', resources: 5, hasLife: true });
    expect(galaxy.livingWorlds()).toBe(before + 1);
  });

  it('finds the richest planet', () => {
    galaxy.addPlanet({ name: 'Midas', type: 'Desert', climate: 'Golden', resources: 999, hasLife: false });
    expect(galaxy.richestPlanet()?.name).toBe('Midas');
  });

  it('groups the planets by type', () => {
    const total = galaxy.planetsByType().reduce((sum, group) => sum + group.count, 0);
    expect(total).toBe(galaxy.planetCount());
  });
});
