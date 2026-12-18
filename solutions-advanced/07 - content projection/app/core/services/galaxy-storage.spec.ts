import { TestBed } from '@angular/core/testing';
import { Galaxy } from './galaxy';
import { GalaxyStorage } from './galaxy-storage';

describe('Galaxy persistence', () => {
  beforeEach(() => localStorage.removeItem('galaxy-builder-v1'));
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.removeItem('galaxy-builder-v1');
  });

  it('saves updates and restores them in a new service instance', () => {
    const galaxy = TestBed.inject(Galaxy);
    galaxy.removePlanet(1);
    TestBed.tick();
    TestBed.resetTestingModule();
    expect(TestBed.inject(Galaxy).planets().some((planet) => planet.id === 1)).toBe(false);
  });

  it('restores an empty galaxy without replacing it with seed data', () => {
    localStorage.setItem('galaxy-builder-v1', '[]');
    expect(TestBed.inject(Galaxy).planetCount()).toBe(0);
  });

  it.each(['bad json', '[{"id":1}]'])('reports corrupt saved data: %s', (saved) => {
    localStorage.setItem('galaxy-builder-v1', saved);
    const galaxy = TestBed.inject(Galaxy);
    expect(galaxy.planetCount()).toBe(4);
    expect(galaxy.storageError()).toContain('could not be read');
  });

  it('reports storage access errors', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Storage quota exceeded');
    });
    const storage = TestBed.inject(GalaxyStorage);
    storage.write([]);
    expect(storage.error()).toContain('could not be saved');
  });
});
