import { TestBed } from '@angular/core/testing';
import { Galaxy } from './galaxy';

describe('Galaxy', () => {
  let galaxy: Galaxy;

  beforeEach(() => {
    localStorage.removeItem('galaxy-builder-v1');
    galaxy = TestBed.inject(Galaxy);
  });

  it('starts with four planets', () => {
    expect(galaxy.planetCount()).toBe(4);
    expect(galaxy.totalResources()).toBe(315);
    expect(galaxy.livingWorlds()).toBe(1);
  });

  it('adds a planet with a new id', () => {
    galaxy.addPlanet({ name: 'Zorion', type: 'Ice', climate: 'Frozen', resources: 10, hasLife: true });
    expect(galaxy.planetCount()).toBe(5);
    expect(galaxy.planets().at(-1)?.id).toBe(5);
    expect(galaxy.totalResources()).toBe(325);
    expect(galaxy.livingWorlds()).toBe(2);
  });

  it('removes a planet', () => {
    galaxy.removePlanet(1);
    expect(galaxy.planetCount()).toBe(3);
    expect(galaxy.livingWorlds()).toBe(0);
  });
});
