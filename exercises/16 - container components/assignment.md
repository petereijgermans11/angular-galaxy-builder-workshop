# Mission 16: Organize the bridge

**Repair:** Container components

## Captain's briefing

The root console is carrying all the feature logic.

**Mission metaphor:** App shell → Planets → cards

**Concept:** Smart vs. presentational components · **Time:** 15 min

**Goal:** Slim down `App` by moving the page into `Planets`.

## Why

`App` should be a shell. One *container* owns state and logic; *presentational* components (card, detail) only show data.

## Why a container and presentational children?

`App` provides the application shell. `Planets` holds the list, filter and selection logic at this stage; `PlanetCard` displays a planet and reports actions. `PlanetDetail` displays the selected planet when the container chooses to render it.

Grouping related files by feature keeps the code that changes together easy to find. Separating state ownership from display makes components easier to reuse and test. In step 19 shared galaxy state moves into a service; the tree can evolve as the app grows.

Further reading: [Angular style guide](https://angular.dev/style-guide)

## Level 1 - Follow along

1. Generate `features/planets/planets` and `features/planets/planet-detail`.
2. Move state, methods and markup from `App` into `Planets`.
3. Move the selected planet details into `PlanetDetail` with a required `planet` input.
4. Import `PlanetDetail` in `Planets` and render it for the selected planet.
5. `App` becomes a header + `<app-planets />`.

Code (added or changed lines are what matters):

`app.ts`

```ts
import { Component } from '@angular/core';
import { Planets } from './features/planets/planets';

@Component({
  imports: [Planets],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected title = 'Galaxy Builder';
}
```

`app.html`

```html
<header class="app-header">
  <h1>🌌 {{ title }}</h1>
</header>

<main>
  <app-planets />
</main>
```

`features/planets/planets.ts`

```ts
import { Component, computed, signal } from '@angular/core';
import { PLANET_EMOJI, PLANET_TYPES, Planet, PlanetType } from '../../core/models/planet.model';
import { randomPlanet } from '../../core/planet-generator';
import { PlanetCard } from './planet-card/planet-card';
import { PlanetDetail } from './planet-detail/planet-detail';

@Component({
  imports: [PlanetCard, PlanetDetail],
  selector: 'app-planets',
  templateUrl: './planets.html',
})
export class Planets {
  protected emoji = PLANET_EMOJI;
  protected planetTypes = PLANET_TYPES;

  protected planets = signal<Planet[]>([
    { id: 1, name: 'Earth', type: 'Terrestrial', climate: 'Temperate', resources: 100, hasLife: true },
    { id: 2, name: 'Mars', type: 'Desert', climate: 'Dry', resources: 50, hasLife: false },
    { id: 3, name: 'Neptune', type: 'Ice', climate: 'Frozen', resources: 75, hasLife: false },
    { id: 4, name: 'Jupiter', type: 'Gas Giant', climate: 'Stormy', resources: 90, hasLife: false },
  ]);
  protected selectedPlanet = signal<Planet | undefined>(undefined);

  protected planetCount = computed(() => this.planets().length);
  protected totalResources = computed(() =>
    this.planets().reduce((total, planet) => total + planet.resources, 0),
  );
  protected livingWorlds = computed(() => this.planets().filter((planet) => planet.hasLife).length);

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
    this.planets.update((planets) => planets.filter((planet) => planet.id !== id));
    if (this.selectedPlanet()?.id === id) {
      this.selectedPlanet.set(undefined);
    }
  }

  protected selectPlanet(planet: Planet): void {
    this.selectedPlanet.set(planet);
  }

  protected discoverLater(): void {
    setTimeout(() => {
      this.planets.update((planets) => {
        const nextId = Math.max(0, ...planets.map((planet) => planet.id)) + 1;
        return [...planets, { id: nextId, ...randomPlanet() }];
      });
    }, 1500);
  }
}
```

`features/planets/planets.html`

```html
<section class="stats">
  <article class="stat-card">
    <div class="value">{{ planetCount() }}</div>
    <div class="label">Discovered planets</div>
  </article>
  <article class="stat-card">
    <div class="value">{{ totalResources() }}</div>
    <div class="label">Total resources</div>
  </article>
  <article class="stat-card">
    <div class="value">{{ livingWorlds() }}</div>
    <div class="label">Worlds with life 👽</div>
  </article>
</section>

<h2>Your planets</h2>

<div class="toolbar">
  <input placeholder="Search planets..." (input)="onSearch($event)" />
  <select (change)="onTypeChange($event)">
    <option value="All">All types</option>
    @for (type of planetTypes; track type) {
      <option [value]="type">{{ emoji[type] }} {{ type }}</option>
    }
  </select>
  <button (click)="discoverLater()">🚀 Discover a planet (takes 1.5s)</button>
</div>
<p class="muted">Showing {{ filteredPlanets().length }} of {{ planetCount() }} planets</p>

<div class="planet-grid">
  @for (planet of filteredPlanets(); track planet.id) {
    <app-planet-card
      [planet]="planet"
      (selected)="selectPlanet($event)"
      (removed)="removePlanet($event.id)"
    />
  } @empty {
    <p class="muted">No planets match your search.</p>
  }
</div>

@if (selectedPlanet(); as planet) {
  <div style="margin-top: 24px">
    <app-planet-detail [planet]="planet" />
  </div>
}
```

`features/planets/planet-detail/planet-detail.ts`

```ts
import { Component, input } from '@angular/core';
import { PLANET_EMOJI, Planet } from '../../../core/models/planet.model';

@Component({
  selector: 'app-planet-detail',
  templateUrl: './planet-detail.html',
})
export class PlanetDetail {
  readonly planet = input.required<Planet>();
  protected emoji = PLANET_EMOJI;
}
```

`features/planets/planet-detail/planet-detail.html`

```html
<section class="panel">
  <h2>{{ emoji[planet().type] }} {{ planet().name }}</h2>
  <div>Id: {{ planet().id }}</div>
  <div>Type: {{ planet().type }}</div>
  <div>Climate: {{ planet().climate }}</div>
  <div>Resources: {{ planet().resources }}</div>

  @switch (planet().type) {
    @case ('Terrestrial') {
      <p class="muted">A rocky world with a solid surface. Perfect for a colony.</p>
    }
    @case ('Gas Giant') {
      <p class="muted">No surface to land on. Bring a very strong spaceship.</p>
    }
    @case ('Ice') {
      <p class="muted">Frozen oceans hide valuable water reserves.</p>
    }
    @case ('Desert') {
      <p class="muted">Dry, dusty and sunny. Pack lots of water.</p>
    }
  }
</section>
```

## Check your understanding

- Trace a selection from a card through `Planets` to the detail component.

## Level 2 - Try it yourself

Add a close output to `PlanetDetail`.

## Level 3 - Challenge

Draw the component tree on paper.

## Common mistakes

- Leaving duplicated code in `App`.
- Circular imports.

## Mission result

The bridge gains a clear component tree.

## Predict and verify

Which component coordinates cards and details?

<details><summary>Reveal after you try it</summary>

The Planets container owns the feature state and coordinates children.

</details>

## Stuck?

```bash
./scripts/use-solution.sh 16
```

Reference solution: `solutions/16 - container components/`. Slides: `slides/16 - container components.pptx`.
