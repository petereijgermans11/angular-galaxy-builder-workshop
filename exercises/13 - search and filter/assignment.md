# Mission 13: Tune the scanner

**Repair:** Search & filter

## Captain's briefing

The crew cannot find a planet in a crowded chart.

**Mission metaphor:** Search + type → filter → cards

**Concept:** Signals as input state · **Time:** 15 min

**Goal:** Filter the list by text and type.

## Why

Filters are state too. Keep `searchTerm` and `typeFilter` as signals and derive `filteredPlanets` - the list follows without any glue code.

## Level 1 - Follow along

1. Add `searchTerm` and `typeFilter` signals.
2. Add `filteredPlanets = computed(...)`.
3. Add an input with `(input)` and a select with `(change)`; loop over `filteredPlanets()`.

Code (added or changed lines are what matters):

`app.ts`

```ts
import { Component, computed, signal } from '@angular/core';
import { PLANET_EMOJI, PLANET_TYPES, Planet, PlanetType } from './core/models/planet.model';
import { randomPlanet } from './core/planet-generator';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected title = 'Galaxy Builder';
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

`app.html`

```html
<header class="app-header">
  <h1>🌌 {{ title }}</h1>
</header>

<main>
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
      <article class="planet-card" [class.life]="planet.hasLife">
        <div class="emoji">{{ emoji[planet.type] }}</div>
        <h3>{{ planet.name }}</h3>
        <p>Type: {{ planet.type }}</p>
        <p>Climate: {{ planet.climate }}</p>
        <p>Resources: {{ planet.resources }}</p>
        <p>Life: {{ planet.hasLife ? 'Yes! 👽' : 'None detected' }}</p>
        <div class="actions">
          <button class="secondary" (click)="selectPlanet(planet)">View</button>
          <button class="danger" (click)="removePlanet(planet.id)">Remove</button>
        </div>
      </article>
    } @empty {
      <p class="muted">No planets match your search.</p>
    }
  </div>

  @if (selectedPlanet(); as planet) {
    <section class="panel" style="margin-top: 24px">
      <h2>{{ emoji[planet.type] }} {{ planet.name }}</h2>
      <div>Id: {{ planet.id }}</div>
      <div>Type: {{ planet.type }}</div>
      <div>Climate: {{ planet.climate }}</div>
      <div>Resources: {{ planet.resources }}</div>

      @switch (planet.type) {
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
  }
</main>
```

## Level 2 - Try it yourself

Make the search case-insensitive.

## Level 3 - Challenge

Add a 'Only worlds with life' checkbox.

## Common mistakes

- Looping over `planets()` instead of `filteredPlanets()`.
- Reading `event.target.value` without a cast.

## Mission result

The chart responds as you search.

## Predict and verify

Does filtering delete planets from the source?

<details><summary>Reveal after you try it</summary>

No. It derives a visible list without deleting the source data.

</details>

## Stuck?

```bash
./scripts/use-solution.sh 13
```

Reference solution: `solutions/13 - search and filter/`. Slides: `slides/13 - search and filter.pptx`.
