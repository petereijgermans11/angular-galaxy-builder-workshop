# Assignment 3: Showing details

**Concept:** `@if ... as`, `@switch` · **Time:** 15 min

**Goal:** Click a planet and show its details.

## Why

`@if (x(); as planet)` unwraps the signal once and gives it a name. `@switch` picks one block per value.

## Level 1 - Follow along

1. Add `selectedPlanet = signal<Planet | undefined>(undefined)`.
2. Add a view button with `(click)` that sets it.
3. Show a panel with `@if (selectedPlanet(); as planet)` and a `@switch (planet.type)`.

Code (added or changed lines are what matters):

`app.ts`

```ts
import { Component, OnInit, signal } from '@angular/core';
import { PLANET_EMOJI, Planet } from './core/models/planet.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App implements OnInit {
  protected readonly title = signal('Galaxy Builder');
  protected readonly planets = signal<Planet[]>([]);
  protected readonly selectedPlanet = signal<Planet | undefined>(undefined);
  protected readonly emoji = PLANET_EMOJI;

  ngOnInit(): void {
    this.planets.set([
      { id: 1, name: 'Earth', type: 'Terrestrial', climate: 'Temperate', resources: 100, hasLife: true },
      { id: 2, name: 'Mars', type: 'Desert', climate: 'Dry', resources: 50, hasLife: false },
      { id: 3, name: 'Neptune', type: 'Ice', climate: 'Frozen', resources: 75, hasLife: false },
      { id: 4, name: 'Jupiter', type: 'Gas Giant', climate: 'Stormy', resources: 90, hasLife: false },
    ]);
  }

  protected onPlanetSelected(planet: Planet): void {
    this.selectedPlanet.set(planet);
  }
}
```

`app.html`

```html
<header class="app-header">
  <h1>🌌 {{ title() }}</h1>
</header>

<main>
  <h2>Discovered planets</h2>
  <ul class="planet-list">
    @for (planet of planets(); track planet.id) {
      <li>
        <span>{{ emoji[planet.type] }} {{ planet.name }}</span>
        <span class="muted">{{ planet.resources }} resources</span>
        <button class="secondary" (click)="onPlanetSelected(planet)">view..</button>
      </li>
    } @empty {
      <li class="muted">No planets discovered yet!</li>
    }
  </ul>

  @if (selectedPlanet(); as planet) {
    <section class="panel">
      <h2>{{ emoji[planet.type] }} {{ planet.name }}</h2>
      <div>Id: {{ planet.id }}</div>
      <div>Type: {{ planet.type }}</div>
      <div>Climate: {{ planet.climate }}</div>
      <div>Resources: {{ planet.resources }}</div>
      <div>Life: {{ planet.hasLife ? 'Yes! 👽' : 'None detected' }}</div>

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

Add a description for every planet type.

## Level 3 - Challenge

Add a close button that clears the selection.

## Common mistakes

- Reading `selectedPlanet()` outside the `@if`.
- Forgetting `@default`.

## Stuck?

```bash
./scripts/use-solution.sh --advanced 03
```

Reference solution: `solutions-advanced/03 - showing details/`. Slides: `slides-advanced/03 - showing details.pptx`.
