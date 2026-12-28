# Mission 14: Build reusable displays

**Repair:** Planet card component

## Captain's briefing

One large template is becoming difficult to maintain.

**Mission metaphor:** Parent data → input → card

**Concept:** Component, `input()` · **Time:** 20 min

**Goal:** Extract the card into its own component.

## Why

`app.html` is getting long. A component is a reusable piece with a clear input: data goes down through `input()`.

## Parent and child: inputs

A parent places a child component in its template and binds data with `[planet]="planet"`. The child declares `input.required<Planet>()` and reads the input signal as `planet()`. Import the standalone child in the parent's component `imports` so the template can use its selector.

The parent owns the list and decides which card is rendered. The child should not mutate its input object: the parent or other children may share the same reference. If a child needs a change, report an event to the parent; the next step introduces outputs.

Further reading: [Component inputs](https://angular.dev/guide/components/inputs)

## Level 1 - Follow along

1. `ng generate component features/planets/planet-card`.
2. Move the card markup there and add `planet = input.required<Planet>()`.
3. Use `<app-planet-card [planet]="planet" />` in the loop. Import `PlanetCard` in `App`.

Code (added or changed lines are what matters):

`app.ts`

```ts
import { Component, computed, signal } from '@angular/core';
import { PLANET_EMOJI, PLANET_TYPES, Planet, PlanetType } from './core/models/planet.model';
import { randomPlanet } from './core/planet-generator';
import { PlanetCard } from './features/planets/planet-card/planet-card';

@Component({
  imports: [PlanetCard],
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

`features/planets/planet-card/planet-card.ts`

```ts
import { Component, input } from '@angular/core';
import { PLANET_EMOJI, Planet } from '../../../core/models/planet.model';

@Component({
  selector: 'app-planet-card',
  templateUrl: './planet-card.html',
})
export class PlanetCard {
  readonly planet = input.required<Planet>();
  protected emoji = PLANET_EMOJI;
}
```

`features/planets/planet-card/planet-card.html`

```html
<article class="planet-card" [class.life]="planet().hasLife">
  <div class="emoji">{{ emoji[planet().type] }}</div>
  <h3>{{ planet().name }}</h3>
  <p>Type: {{ planet().type }}</p>
  <p>Climate: {{ planet().climate }}</p>
  <p>Resources: {{ planet().resources }}</p>
  <p>Life: {{ planet().hasLife ? 'Yes! 👽' : 'None detected' }}</p>
</article>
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
      <div>
        <app-planet-card [planet]="planet" />
        <div class="actions">
          <button class="secondary" (click)="selectPlanet(planet)">View</button>
          <button class="danger" (click)="removePlanet(planet.id)">Remove</button>
        </div>
      </div>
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

## Check your understanding

- Identify which component owns the planet list and which component displays one planet.

## Level 2 - Try it yourself

Show the `climate` in the card as a small badge.

## Level 3 - Challenge

Make a second use of the card: show the selected planet in a big version.

## Common mistakes

- Not adding the component to `imports`.
- Reading `planet` instead of `planet()`.

## Mission result

Reusable cards light up across the chart.

## Predict and verify

Who owns the list after extracting the card?

<details><summary>Reveal after you try it</summary>

The parent still owns the list; the card receives one planet.

</details>

**Mission reward:** [Activate holographic displays](../extra/hologram-reward.md) (optional, about 5 minutes).

## Stuck?

```bash
./scripts/use-solution.sh 14
```

Reference solution: `solutions/14 - planet card component/`. Slides: `slides/14 - planet card component.pptx`.
