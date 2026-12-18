import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';
import { MissionControl } from '../../core/services/mission-control';
import { Discovery } from './discovery';

describe('Discovery feature guard', () => {
  beforeEach(() => {
    localStorage.removeItem('galaxy-builder-v1');
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding())],
    });
  });

  it('opens discovery when the scanner is online', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/discover', Discovery);
    expect(TestBed.inject(Router).url).toBe('/discover');
  });

  it('redirects when offline and allows navigation after enabling', async () => {
    const mission = TestBed.inject(MissionControl);
    mission.discoveryEnabled.set(false);
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/discover');
    expect(TestBed.inject(Router).url).toBe('/dashboard');
    mission.discoveryEnabled.set(true);
    await harness.navigateByUrl('/discover', Discovery);
    expect(TestBed.inject(Router).url).toBe('/discover');
  });
});
