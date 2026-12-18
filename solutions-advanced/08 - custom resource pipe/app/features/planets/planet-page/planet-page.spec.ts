import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../../app.routes';
import { PlanetPage } from './planet-page';

describe('PlanetPage with resolver', () => {
  beforeEach(() => {
    localStorage.removeItem('galaxy-builder-v1');
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding())],
    });
  });

  it('resolves the planet before rendering the page', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/planets/2', PlanetPage);
    expect(harness.routeNativeElement?.textContent).toContain('Mars');
  });

  it('redirects unknown ids to the list', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/planets/99');
    expect(TestBed.inject(Router).url).toBe('/planets');
  });

  it('updates resolved data when only the id changes', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/planets/1', PlanetPage);
    await harness.navigateByUrl('/planets/2', PlanetPage);
    expect(harness.routeNativeElement?.textContent).toContain('Mars');
    expect(harness.routeNativeElement?.textContent).not.toContain('Earth');
  });
});
