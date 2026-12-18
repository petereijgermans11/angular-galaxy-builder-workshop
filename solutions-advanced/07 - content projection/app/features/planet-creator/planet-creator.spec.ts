import { TestBed } from '@angular/core/testing';
import { Galaxy } from '../../core/services/galaxy';
import { PlanetCreator } from './planet-creator';

describe('PlanetCreator (Signal Forms)', () => {
  beforeEach(() => localStorage.removeItem('galaxy-builder-v1'));
  async function setup() {
    const fixture = TestBed.createComponent(PlanetCreator);
    await fixture.whenStable();
    return { fixture, galaxy: TestBed.inject(Galaxy), element: fixture.nativeElement as HTMLElement };
  }

  function type(element: HTMLElement, selector: string, value: string) {
    const input = element.querySelector<HTMLInputElement>(selector)!;
    input.value = value;
    input.dispatchEvent(new Event('input'));
  }

  it('does not add a planet and shows an error when the name is missing', async () => {
    const { fixture, galaxy, element } = await setup();
    element.querySelector<HTMLButtonElement>('button')?.click();
    await fixture.whenStable();
    expect(galaxy.planetCount()).toBe(4);
    expect(element.querySelector('.error')?.textContent).toContain('needs a name');
  });

  it('requires a name of at least 3 characters', async () => {
    const { fixture, element } = await setup();
    type(element, '#name', 'ab');
    element.querySelector<HTMLInputElement>('#name')!.dispatchEvent(new Event('blur'));
    await fixture.whenStable();
    expect(element.querySelector('.error')?.textContent).toContain('at least 3');
  });

  it('rejects the name Pluto with a custom validator', async () => {
    const { fixture, galaxy, element } = await setup();
    type(element, '#name', 'Pluto');
    await fixture.whenStable();
    element.querySelector<HTMLButtonElement>('button')?.click();
    await fixture.whenStable();
    expect(galaxy.planetCount()).toBe(4);
    expect(element.querySelector('.error')?.textContent).toContain('dwarf planet');
  });

  it('adds a planet to the galaxy when the form is valid', async () => {
    const { fixture, galaxy, element } = await setup();
    type(element, '#name', 'Zorion');
    await fixture.whenStable();
    element.querySelector<HTMLButtonElement>('button')?.click();
    await fixture.whenStable();
    expect(galaxy.planetCount()).toBe(5);
    expect(galaxy.planets().at(-1)?.name).toBe('Zorion');
    expect(element.querySelector('.success')?.textContent).toContain('Zorion');
  });
});
