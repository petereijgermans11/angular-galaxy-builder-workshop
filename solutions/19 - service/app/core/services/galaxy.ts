import { Service, computed, signal } from '@angular/core';
import { NewPlanet, Planet } from '../models/planet.model';

@Service()
export class Galaxy {
  private readonly _planets = signal<Planet[]>([
    { id: 1, name: 'Earth', type: 'Terrestrial', climate: 'Temperate', resources: 100, hasLife: true },
    { id: 2, name: 'Mars', type: 'Desert', climate: 'Dry', resources: 50, hasLife: false },
    { id: 3, name: 'Neptune', type: 'Ice', climate: 'Frozen', resources: 75, hasLife: false },
    { id: 4, name: 'Jupiter', type: 'Gas Giant', climate: 'Stormy', resources: 90, hasLife: false },
  ]);

  // Components can read the state, but only this service can change it.
  readonly planets = this._planets.asReadonly();

  readonly planetCount = computed(() => this.planets().length);
  readonly totalResources = computed(() =>
    this.planets().reduce((total, planet) => total + planet.resources, 0),
  );
  readonly livingWorlds = computed(() => this.planets().filter((planet) => planet.hasLife).length);

  addPlanet(newPlanet: NewPlanet): void {
    this._planets.update((planets) => {
      const nextId = Math.max(0, ...planets.map((planet) => planet.id)) + 1;
      return [...planets, { id: nextId, ...newPlanet }];
    });
  }

  removePlanet(id: number): void {
    this._planets.update((planets) => planets.filter((planet) => planet.id !== id));
  }
}
