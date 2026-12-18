import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Planet } from '../models/planet.model';
import { Galaxy } from './galaxy';

const SEED: Planet[] = [
  { id: 1, name: 'Earth', type: 'Terrestrial', climate: 'Temperate', resources: 100, hasLife: true },
  { id: 2, name: 'Mars', type: 'Desert', climate: 'Dry', resources: 50, hasLife: false },
  { id: 3, name: 'Neptune', type: 'Ice', climate: 'Frozen', resources: 75, hasLife: false },
];

describe('Galaxy', () => {
  let galaxy: Galaxy;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    http = TestBed.inject(HttpTestingController);
    galaxy = TestBed.inject(Galaxy);
    http.expectOne('api/planets').flush(SEED);
  });

  afterEach(() => http.verify());

  it('loads the planets from the api', () => {
    expect(galaxy.planets()).toEqual(SEED);
    expect(galaxy.loading()).toBe(false);
  });

  it('calculates the statistics', () => {
    expect(galaxy.planetCount()).toBe(3);
    expect(galaxy.totalResources()).toBe(225);
    expect(galaxy.livingWorlds()).toBe(1);
    expect(galaxy.typeCount()).toBe(3);
    expect(galaxy.richestPlanet()?.name).toBe('Earth');
  });

  it('groups the planets by type', () => {
    const total = galaxy.planetsByType().reduce((sum, group) => sum + group.count, 0);
    expect(total).toBe(galaxy.planetCount());
  });

  it('adds a planet with a POST request', () => {
    const newPlanet = { name: 'Zorion', type: 'Ice', climate: 'Frozen', resources: 10, hasLife: false } as const;

    galaxy.addPlanet(newPlanet).subscribe();
    http.expectOne({ method: 'POST', url: 'api/planets' }).flush({ ...newPlanet, id: 4 });

    expect(galaxy.planetCount()).toBe(4);
  });

  it('removes a planet with a DELETE request', () => {
    galaxy.removePlanet(1).subscribe();
    http.expectOne({ method: 'DELETE', url: 'api/planets/1' }).flush(null);

    expect(galaxy.planets().some((planet) => planet.id === 1)).toBe(false);
  });

  it('exposes an error when loading fails', () => {
    galaxy.load();
    http.expectOne('api/planets').flush('boom', { status: 500, statusText: 'Server Error' });
    http.expectOne('api/planets').flush('boom', { status: 500, statusText: 'Server Error' });

    expect(galaxy.error()).toBeDefined();
  });
});
