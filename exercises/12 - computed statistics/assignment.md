# Mission 12: Power the dashboard

**Repair:** Computed statistics

## Captain's briefing

Totals become stale when planets change.

**Mission metaphor:** Planet signal → computed → totals

**Concept:** `computed()` · **Time:** 15 min

**Goal:** Show a dashboard with totals that stay correct.

## Why

Derived state must never be copied by hand. `computed()` recalculates automatically and caches the result.

## Level 1 - Follow along

1. Add `planetCount`, `totalResources`, `livingWorlds` as `computed(() => ...)`.
2. Show them in `.stat` cards.
3. Remove a planet: all numbers update.

Code (added or changed lines are what matters):

`app.ts`

```ts
import { Component, computed, signal } from '@angular/core';
import { PLANET_EMOJI, Planet } from './core/models/planet.model';
import { randomPlanet } from './core/planet-generator';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected title = 'Galaxy Builder';
  protected emoji = PLANET_EMOJI;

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

  <button (click)="discoverLater()">🚀 Discover a planet (takes 1.5s)</button>
  <br /><br />

  <div class="planet-grid">
    @for (planet of planets(); track planet.id) {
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
      <p class="muted">No planets discovered yet!</p>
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

Add `averageResources`.

## Level 3 - Challenge

Add `richestPlanet` (hint: `reduce`).

## Common mistakes

- Writing to a computed.
- Calling `computed` without the arrow function.

## Mission result

Dashboard counters update automatically.

## Predict and verify

What happens to the total after removing a planet?

<details><summary>Reveal after you try it</summary>

The computed values reflect the updated planet list.

</details>

**Mission reward:** [Power up the station](../extra/energy-reward.md) (optional, about 10 minutes).

## Stuck?

```bash
./scripts/use-solution.sh 12
```

Reference solution: `solutions/12 - computed statistics/`. Slides: `slides/12 - computed statistics.pptx`.
