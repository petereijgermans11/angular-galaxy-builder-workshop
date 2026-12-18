# Assignment 10: Dashboard

**Concept:** Computed signals in a service · **Time:** 15 min

**Goal:** Build a mission-control dashboard.

## Why

The service holds the state, so the dashboard is always right after you navigate. All numbers are computed.

## Level 1 - Follow along

1. In `Galaxy` add `livingWorlds`, `typeCount`, `richestPlanet`, `planetsByType`.
2. Inject `Galaxy` in `Dashboard` and show four stat cards.
3. Show the planets per type and the richest planet.

Code (added or changed lines are what matters):

`core/services/galaxy.ts`

```ts
import { Service, computed, signal } from '@angular/core';
import { NewPlanet, PLANET_TYPES, Planet } from '../models/planet.model';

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
    const nextId = Math.max(0, ...this.planets().map((planet) => planet.id)) + 1;
    this._planets.update((planets) => [...planets, { ...newPlanet, id: nextId }]);
  }

  removePlanet(id: number): void {
    this._planets.update((planets) => planets.filter((planet) => planet.id !== id));
  }
}
```

`features/dashboard/dashboard.html`

```html
<h2>Welcome, Commander! 🚀</h2>

<section class="stats">
  <article class="stat-card">
    <div class="value">{{ galaxy.planetCount() }}</div>
    <div class="label">Discovered planets</div>
  </article>
  <article class="stat-card">
    <div class="value">{{ galaxy.totalResources() }}</div>
    <div class="label">Total resources</div>
  </article>
  <article class="stat-card">
    <div class="value">{{ galaxy.livingWorlds() }}</div>
    <div class="label">Worlds with life 👽</div>
  </article>
  <article class="stat-card">
    <div class="value">{{ galaxy.typeCount() }}</div>
    <div class="label">Different planet types</div>
  </article>
</section>

<section class="panel" style="margin-top: 24px">
  <h3>Your universe by type</h3>
  <ul class="planet-list">
    @for (group of galaxy.planetsByType(); track group.type) {
      <li>
        <span>{{ emoji[group.type] }} {{ group.type }}</span>
        <span class="badge">{{ group.count }}</span>
      </li>
    }
  </ul>

  @if (galaxy.richestPlanet(); as richest) {
    <p>
      💎 Richest planet: <strong>{{ richest.name }}</strong> ({{ richest.resources }} resources)
    </p>
  }
</section>
```

## Level 2 - Try it yourself

Remove a planet and go back to the dashboard.

## Level 3 - Challenge

Show the average resources or a percentage bar per type.

## Common mistakes

- Copying values instead of using `computed()`.
- Writing to a computed.

## Stuck?

```bash
./scripts/use-solution.sh --advanced 10
```

Reference solution: `solutions-advanced/10 - dashboard/`. Slides: `slides-advanced/10 - dashboard.pptx`.
