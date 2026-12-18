import { TestBed } from '@angular/core/testing';
import { Galaxy } from '../../core/services/galaxy';
import { PlanetCreator } from './planet-creator';

describe('PlanetCreator', () => {
  function setup() {
    const fixture = TestBed.createComponent(PlanetCreator);
    fixture.detectChanges();
    return { fixture, galaxy: TestBed.inject(Galaxy), component: fixture.componentInstance as any };
  }

  it('is invalid without a name', () => {
    const { component } = setup();
    expect(component.form.invalid).toBe(true);
  });

  it('requires a name of at least 3 characters', () => {
    const { component } = setup();
    component.form.controls.name.setValue('ab');
    expect(component.form.controls.name.hasError('minlength')).toBe(true);
  });

  it('adds a planet when the form is valid', () => {
    const { component, galaxy } = setup();
    const before = galaxy.planetCount();
    component.form.controls.name.setValue('Zorion');
    component.createPlanet();
    expect(galaxy.planetCount()).toBe(before + 1);
  });
});
