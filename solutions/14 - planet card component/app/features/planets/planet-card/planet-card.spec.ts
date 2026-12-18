import { TestBed } from '@angular/core/testing';
import { Planet } from '../../../core/models/planet.model';
import { PlanetCard } from './planet-card';

describe('PlanetCard', () => {
  it('should show the planet it receives', async () => {
    const planet: Planet = { id: 1, name: 'Hoth', type: 'Ice', climate: 'Frozen', resources: 10, hasLife: false };
    const fixture = TestBed.createComponent(PlanetCard);
    fixture.componentRef.setInput('planet', planet);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Hoth');
  });
});
