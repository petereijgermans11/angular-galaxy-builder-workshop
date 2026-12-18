import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Galaxy } from '../../core/services/galaxy';
import { PlanetCreator } from './planet-creator';

describe('PlanetCreator', () => {
  let http: HttpTestingController;
  let component: any;
  let galaxy: Galaxy;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    http = TestBed.inject(HttpTestingController);
    galaxy = TestBed.inject(Galaxy);
    http.expectOne('api/planets').flush([]);
    const fixture = TestBed.createComponent(PlanetCreator);
    fixture.detectChanges();
    component = fixture.componentInstance;
  });

  it('is invalid without a name', () => {
    expect(component.form.invalid).toBe(true);
  });

  it('requires a name of at least 3 characters', () => {
    component.form.controls.name.setValue('ab');
    expect(component.form.controls.name.hasError('minlength')).toBe(true);
  });

  it('does not send a request when the form is invalid', () => {
    component.createPlanet();
    http.expectNone('api/planets');
  });

  it('creates a planet when the form is valid', () => {
    component.form.controls.name.setValue('Zorion');
    component.createPlanet();

    const request = http.expectOne({ method: 'POST', url: 'api/planets' });
    request.flush({ ...request.request.body, id: 1 });

    expect(galaxy.planetCount()).toBe(1);
    expect(component.createdPlanet()).toBe('Zorion');
  });
});
