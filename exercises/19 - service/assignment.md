# Assignment 19: A service

**Concept:** `@Service()`, `inject()` · **Time:** 20 min

**Goal:** Share galaxy state between components.

## Why

State inside one component cannot be seen elsewhere. A service is one instance that lives for the app; components `inject()` it.

## Level 1 - Follow along

1. Create `core/services/galaxy.ts` with `@Service()`.
2. Move the `planets` signal and the computed stats into it; expose a readonly signal.
3. `addPlanet()` and `removePlanet()` live in the service.
4. `Planets` and `PlanetCreator` use `inject(Galaxy)`; the `created` output disappears.

Code (added or changed lines are what matters):

`core/services/galaxy.ts`

```ts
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
```

`features/planets/planets.ts`

```ts
import { Component, computed, inject, signal } from '@angular/core';
import { PLANET_EMOJI, PLANET_TYPES, Planet, PlanetType } from '../../core/models/planet.model';
import { randomPlanet } from '../../core/planet-generator';
import { Galaxy } from '../../core/services/galaxy';
import { PlanetCreator } from '../planet-creator/planet-creator';
import { PlanetCard } from './planet-card/planet-card';
import { PlanetDetail } from './planet-detail/planet-detail';

@Component({
  imports: [PlanetCard, PlanetDetail, PlanetCreator],
  selector: 'app-planets',
  templateUrl: './planets.html',
})
export class Planets {
  private galaxy = inject(Galaxy);

  protected emoji = PLANET_EMOJI;
  protected planetTypes = PLANET_TYPES;

  protected planets = this.galaxy.planets;
  protected planetCount = this.galaxy.planetCount;
  protected totalResources = this.galaxy.totalResources;
  protected livingWorlds = this.galaxy.livingWorlds;

  protected selectedPlanet = signal<Planet | undefined>(undefined);

  protected searchTerm = signal('');
  protected typeFilter = signal<PlanetType | 'All'>('All');

  protected filteredPlanets = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const type = this.typeFilter();
    return this.planets()
      .filter((planet) => type === 'All' || planet.type === type)
      .filter((planet) => planet.name.toLowerCase().includes(term));
  });

  protected onSearch(event: Event): void {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  protected onTypeChange(event: Event): void {
    this.typeFilter.set((event.target as HTMLSelectElement).value as PlanetType | 'All');
  }

  protected removePlanet(id: number): void {
    this.galaxy.removePlanet(id);
    if (this.selectedPlanet()?.id === id) {
      this.selectedPlanet.set(undefined);
    }
  }

  protected selectPlanet(planet: Planet): void {
    this.selectedPlanet.set(planet);
  }

  protected discoverLater(): void {
    setTimeout(() => this.galaxy.addPlanet(randomPlanet()), 1500);
  }
}
```

## Level 2 - Try it yourself

Add `clear()` to the service and a button that calls it.

## Level 3 - Challenge

Persist the planets in `localStorage` with an `effect()`.

## Common mistakes

- Exposing the writable signal.
- Creating the service with `new`.

## Stuck?

```bash
./scripts/use-solution.sh 19
```

Reference solution: `solutions/19 - service/`. Slides: `slides/19 - service.pptx`.
