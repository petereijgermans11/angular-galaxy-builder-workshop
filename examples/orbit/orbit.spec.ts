import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';
import { Planet } from '../../core/models/planet.model';
import { Galaxy } from '../../core/services/galaxy';
import { Orbit } from './orbit';

@Component({ template: 'Planet details' })
class PlanetPage {}

describe('Orbit mission reward', () => {
  const earth: Planet = {
    id: 1, name: 'Earth', type: 'Terrestrial', climate: 'Temperate', resources: 100, hasLife: true,
  };
  const mars: Planet = {
    id: 2, name: 'Mars', type: 'Desert', climate: 'Dry', resources: 50, hasLife: false,
  };
  const planets = signal<Planet[]>([]);

  beforeEach(() => {
    planets.set([earth]);
    TestBed.configureTestingModule({
      providers: [
        { provide: Galaxy, useValue: { planets: planets.asReadonly() } },
        provideRouter([
          { path: 'orbit', component: Orbit },
          { path: 'planets/:id', component: PlanetPage },
        ]),
      ],
    });

  });

  it('updates the visible orbits when galaxy state changes', async () => {
    const harness = await RouterTestingHarness.create('/orbit');
    expect(harness.routeNativeElement?.querySelectorAll('a.planet').length).toBe(1);
    planets.update((current) => [...current, mars]);
    harness.detectChanges();
    const links = harness.routeNativeElement?.querySelectorAll('a.planet');
    expect(links?.length).toBe(2);
    expect(links?.[1].getAttribute('aria-label')).toBe('View planet Mars');
    planets.set([]);
    harness.detectChanges();
    expect(harness.routeNativeElement?.textContent).toContain('No planets yet');
  });

  it('navigates to the selected planet page', async () => {
    const harness = await RouterTestingHarness.create('/orbit');
    const link = harness.routeNativeElement?.querySelector('a.planet') as HTMLAnchorElement;
    expect(link.getAttribute('href')).toBe('/planets/1');
    link.click();
    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/planets/1');
  });
});

describe('Orbit with the station routes', () => {
  it('opens the actual resolved planet page', async () => {
    const planets = signal<Planet[]>([
      { id: 1, name: 'Earth', type: 'Terrestrial', climate: 'Temperate', resources: 100, hasLife: true },
    ]);
    TestBed.configureTestingModule({
      providers: [
        { provide: Galaxy, useValue: { planets: planets.asReadonly() } },
        provideRouter(routes, withComponentInputBinding()),
      ],
    });
    const harness = await RouterTestingHarness.create('/orbit');
    const link = harness.routeNativeElement?.querySelector('a.planet') as HTMLAnchorElement;
    expect(link).toBeTruthy();
    link.click();
    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/planets/1');
    expect(harness.routeNativeElement?.textContent).toContain('Earth');
  });
});
