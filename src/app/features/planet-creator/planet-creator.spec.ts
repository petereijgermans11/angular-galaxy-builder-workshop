import { TestBed } from '@angular/core/testing';
import { NewPlanet } from '../../core/models/planet.model';
import { PlanetCreator } from './planet-creator';

describe('PlanetCreator', () => {
  function setup() {
    const fixture = TestBed.createComponent(PlanetCreator);
    fixture.detectChanges();
    const created: NewPlanet[] = [];
    fixture.componentInstance.created.subscribe((planet) => created.push(planet));
    return { fixture, created, component: fixture.componentInstance as any };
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

  it('does not emit when the form is invalid', () => {
    const { component, created } = setup();
    component.createPlanet();
    expect(created.length).toBe(0);
  });

  it('emits a new planet when the form is valid', () => {
    const { component, created } = setup();
    component.form.controls.name.setValue('Zorion');
    component.createPlanet();
    expect(created.length).toBe(1);
    expect(created[0].name).toBe('Zorion');
  });
});
