import { TestBed } from '@angular/core/testing';
import { NewPlanet } from '../../core/models/planet.model';
import { PlanetCreator } from './planet-creator';

describe('PlanetCreator (Signal Forms)', () => {
  async function setup() {
    const fixture = TestBed.createComponent(PlanetCreator);
    await fixture.whenStable();
    const created: NewPlanet[] = [];
    fixture.componentInstance.created.subscribe((planet) => created.push(planet));
    return { fixture, created, element: fixture.nativeElement as HTMLElement };
  }

  function type(element: HTMLElement, selector: string, value: string) {
    const input = element.querySelector<HTMLInputElement>(selector)!;
    input.value = value;
    input.dispatchEvent(new Event('input'));
  }

  it('does not emit and shows an error when the name is missing', async () => {
    const { fixture, created, element } = await setup();
    element.querySelector<HTMLButtonElement>('button')?.click();
    await fixture.whenStable();
    expect(created.length).toBe(0);
    expect(element.querySelector('.error')?.textContent).toContain('needs a name');
  });

  it('requires a name of at least 3 characters', async () => {
    const { fixture, element } = await setup();
    type(element, '#name', 'ab');
    element.querySelector<HTMLInputElement>('#name')!.dispatchEvent(new Event('blur'));
    await fixture.whenStable();
    expect(element.querySelector('.error')?.textContent).toContain('at least 3');
  });

  it('emits a new planet when the form is valid', async () => {
    const { fixture, created, element } = await setup();
    type(element, '#name', 'Zorion');
    await fixture.whenStable();
    element.querySelector<HTMLButtonElement>('button')?.click();
    await fixture.whenStable();
    expect(created.length).toBe(1);
    expect(created[0].name).toBe('Zorion');
    expect(element.querySelector('.success')?.textContent).toContain('Zorion');
  });
});
