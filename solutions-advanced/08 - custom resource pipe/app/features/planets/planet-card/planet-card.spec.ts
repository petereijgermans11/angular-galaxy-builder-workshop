import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Planet } from '../../../core/models/planet.model';
import { PlanetCard } from './planet-card';

describe('PlanetCard', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter([])] }));

  it('should show the planet it receives', async () => {
    const planet: Planet = { id: 1, name: 'Hoth', type: 'Ice', climate: 'Frozen', resources: 10, hasLife: false };
    const fixture = TestBed.createComponent(PlanetCard);
    fixture.componentRef.setInput('planet', planet);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Hoth');
    expect(fixture.nativeElement.querySelector('.badge').textContent).toContain('Poor');
  });

  it('should emit when the buttons are clicked', async () => {
    const planet: Planet = { id: 1, name: 'Hoth', type: 'Ice', climate: 'Frozen', resources: 10, hasLife: false };
    const fixture = TestBed.createComponent(PlanetCard);
    fixture.componentRef.setInput('planet', planet);
    await fixture.whenStable();
    const selected: Planet[] = [];
    const removed: Planet[] = [];
    fixture.componentInstance.selected.subscribe((p) => selected.push(p));
    fixture.componentInstance.removed.subscribe((p) => removed.push(p));

    const element = fixture.nativeElement as HTMLElement;
    element.querySelector<HTMLButtonElement>('button.secondary')?.click();
    element.querySelector<HTMLButtonElement>('button.danger')?.click();
    expect(selected).toEqual([planet]);
    expect(removed).toEqual([planet]);
  });

  it('updates an OnPush card when it receives a new planet object', async () => {
    const planet: Planet = { id: 1, name: 'Hoth', type: 'Ice', climate: 'Frozen', resources: 10, hasLife: false };
    const fixture = TestBed.createComponent(PlanetCard);
    fixture.componentRef.setInput('planet', planet);
    await fixture.whenStable();
    fixture.componentRef.setInput('planet', { ...planet, name: 'New Hoth' });
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('h3').textContent).toContain('New Hoth');
  });
});
