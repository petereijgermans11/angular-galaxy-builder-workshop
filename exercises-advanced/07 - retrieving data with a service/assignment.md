# Assignment 7: A service with signals

**Concept:** `inject()`, `asReadonly()`, `computed()` · **Time:** 25 min

**Goal:** Put the galaxy state in a service.

## Why

State in a service is shared and testable. `asReadonly()` lets components read but not write; `computed()` derives totals automatically.

## Level 1 - Follow along

1. Generate `core/services/galaxy`.
2. Move the planets in: `_planets` signal + `planets = _planets.asReadonly()`.
3. Add `planetCount` and `totalResources` as `computed()`.
4. Add `addPlanet` and `removePlanet` with `update(...)`.
5. `Planets` uses `inject(Galaxy)`; write `galaxy.spec.ts`.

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

  readonly planets = this._planets.asReadonly();

  readonly planetCount = computed(() => this.planets().length);

  readonly totalResources = computed(() =>
    this.planets().reduce((total, planet) => total + planet.resources, 0),
  );

  addPlanet(newPlanet: NewPlanet): void {
    const nextId = Math.max(0, ...this.planets().map((planet) => planet.id)) + 1;
    this._planets.update((planets) => [...planets, { ...newPlanet, id: nextId }]);
  }

  removePlanet(id: number): void {
    this._planets.update((planets) => planets.filter((planet) => planet.id !== id));
  }
}
```

`features/planets/planets.ts`

```ts
import { Component, inject, signal } from '@angular/core';
import { Planet } from '../../core/models/planet.model';
import { Galaxy } from '../../core/services/galaxy';
import { PlanetDetail } from './planet-detail/planet-detail';
import { PlanetList } from './planet-list/planet-list';

@Component({
  imports: [PlanetDetail, PlanetList],
  selector: 'app-planets',
  templateUrl: './planets.html',
})
export class Planets {
  private readonly galaxy = inject(Galaxy);

  protected readonly planets = this.galaxy.planets;
  protected readonly planetCount = this.galaxy.planetCount;
  protected readonly totalResources = this.galaxy.totalResources;
  protected readonly selectedPlanet = signal<Planet | undefined>(undefined);

  protected onPlanetSelected(planet: Planet): void {
    this.selectedPlanet.set(planet);
  }

  protected onPlanetRemoved(planet: Planet): void {
    this.galaxy.removePlanet(planet.id);
    this.selectedPlanet.set(undefined);
  }
}
```

## Level 2 - Try it yourself

Add a computed `livingWorlds`.

## Level 3 - Challenge

Add `clear()` and a button for it.

## Common mistakes

- Mutating the array instead of creating a new one.
- Exposing the writable signal.

## Stuck?

```bash
./scripts/use-solution.sh --advanced 07
```

Reference solution: `solutions-advanced/07 - retrieving data with a service/`. Slides: `slides-advanced/07 - retrieving data with a service.pptx`.
