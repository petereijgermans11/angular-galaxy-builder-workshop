import { Service, computed, effect, inject, signal } from '@angular/core';
import { NewPlanet, PLANET_TYPES, Planet } from '../models/planet.model';
import { GalaxyStorage } from './galaxy-storage';

@Service()
export class Galaxy {
  private storage = inject(GalaxyStorage);
  private readonly _planets = signal<Planet[]>([
    { id: 1, name: 'Earth', type: 'Terrestrial', climate: 'Temperate', resources: 100, hasLife: true },
    { id: 2, name: 'Mars', type: 'Desert', climate: 'Dry', resources: 50, hasLife: false },
    { id: 3, name: 'Neptune', type: 'Ice', climate: 'Frozen', resources: 75, hasLife: false },
    { id: 4, name: 'Jupiter', type: 'Gas Giant', climate: 'Stormy', resources: 90, hasLife: false },
  ]);

  // Components can read the state, but only this service can change it.
  readonly planets = this._planets.asReadonly();
  readonly storageError = this.storage.error.asReadonly();

  constructor() {
    const saved = this.storage.read();
    if (saved !== undefined) this._planets.set(saved);
    // Read once before the effect writes: do not overwrite the saved galaxy with seed data.
    effect(() => this.storage.write(this.planets()));
  }

  readonly planetCount = computed(() => this.planets().length);
  readonly totalResources = computed(() =>
    this.planets().reduce((total, planet) => total + planet.resources, 0),
  );
  readonly livingWorlds = computed(() => this.planets().filter((planet) => planet.hasLife).length);
  readonly typeCount = computed(() => new Set(this.planets().map((planet) => planet.type)).size);
  readonly richestPlanet = computed(() =>
    this.planets().reduce<Planet | undefined>(
      (best, planet) => (!best || planet.resources > best.resources ? planet : best),
      undefined,
    ),
  );
  readonly planetsByType = computed(() =>
    PLANET_TYPES.map((type) => ({
      type,
      count: this.planets().filter((planet) => planet.type === type).length,
    })),
  );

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
