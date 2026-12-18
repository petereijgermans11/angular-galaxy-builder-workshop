# Assignment 8: Search & filter

**Concept:** Signals as input state · **Time:** 15 min

**Goal:** Find a planet fast.

## Why

Filters are state. Keep them in signals and derive the list with `computed()` - nothing has to be refreshed by hand.

## Level 1 - Follow along

1. Add `searchTerm` and `typeFilter` signals.
2. Add `filteredPlanets = computed(...)`.
3. Add a toolbar and pass `filteredPlanets()` to the list.

Code (added or changed lines are what matters):

`features/planets/planets.ts`

```ts
import { Component, computed, inject, signal } from '@angular/core';
import { PLANET_TYPES, Planet, PlanetType } from '../../core/models/planet.model';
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

  protected readonly planetTypes = PLANET_TYPES;
  protected readonly planetCount = this.galaxy.planetCount;
  protected readonly totalResources = this.galaxy.totalResources;

  protected readonly searchTerm = signal('');
  protected readonly typeFilter = signal<PlanetType | 'All'>('All');
  protected readonly selectedPlanet = signal<Planet | undefined>(undefined);

  protected readonly filteredPlanets = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const type = this.typeFilter();
    return this.galaxy
      .planets()
      .filter((planet) => type === 'All' || planet.type === type)
      .filter((planet) => planet.name.toLowerCase().includes(term));
  });

  protected onSearch(event: Event): void {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  protected onTypeChange(event: Event): void {
    this.typeFilter.set((event.target as HTMLSelectElement).value as PlanetType | 'All');
  }

  protected onPlanetSelected(planet: Planet): void {
    this.selectedPlanet.set(planet);
  }

  protected onPlanetRemoved(planet: Planet): void {
    this.galaxy.removePlanet(planet.id);
    this.selectedPlanet.set(undefined);
  }
}
```

`features/planets/planets.html`

```html
<h2>Discovered planets</h2>
<p class="muted">
  Showing {{ filteredPlanets().length }} of {{ planetCount() }} planets · {{ totalResources() }} resources in total
</p>

<div class="toolbar">
  <input type="search" placeholder="Search by name..." aria-label="Search planets" (input)="onSearch($event)" />
  <select aria-label="Filter by type" (change)="onTypeChange($event)">
    <option value="All">All types</option>
    @for (type of planetTypes; track type) {
      <option [value]="type">{{ type }}</option>
    }
  </select>
</div>

<app-planet-list
  [planets]="filteredPlanets()"
  [selectedPlanet]="selectedPlanet()"
  (planetSelected)="onPlanetSelected($event)"
/>

@if (selectedPlanet(); as planet) {
  <app-planet-detail [planet]="planet" (remove)="onPlanetRemoved(planet)" />
}
```

## Level 2 - Try it yourself

Add a checkbox 'Only worlds with life'.

## Level 3 - Challenge

Sort by resources (descending) inside the computed.

## Common mistakes

- Passing `planets()` instead of `filteredPlanets()`.
- Case-sensitive search.

## Stuck?

```bash
./scripts/use-solution.sh --advanced 08
```

Reference solution: `solutions-advanced/08 - search and filter/`. Slides: `slides-advanced/08 - search and filter.pptx`.
