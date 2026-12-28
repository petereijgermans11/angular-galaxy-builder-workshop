# Mission 2: The ship loses its memory

**Repair:** Persist the galaxy with effect()

## Captain's briefing

A browser refresh erases changes to the galaxy.

**Mission metaphor:** Read storage → signal → save

**Concept:** effect(), localStorage, runtime validation · **Time:** 25 min

**Goal:** Keep created and removed planets after a page refresh.

## Why

computed derives values; effect synchronizes state with an external system. Read storage before starting the write effect, and validate stored JSON because TypeScript cannot validate it at runtime.

## Level 1 - Follow along

1. Create GalaxyStorage with read/write methods and a visible error signal.
2. Validate the saved array and its planet objects before accepting it.
3. Restore in Galaxy's constructor, then use effect(() => storage.write(planets())).
4. Show storageError in App. Add/remove a planet and refresh.
5. Test restoration, an empty galaxy, malformed JSON and a storage write failure.

Code (added or changed lines are what matters):

`core/services/galaxy-storage.ts`

```ts
import { Service, signal } from '@angular/core';
import { PLANET_TYPES, Planet } from '../models/planet.model';

const KEY = 'galaxy-builder-v1';

function isPlanet(value: unknown): value is Planet {
  if (typeof value !== 'object' || value === null) return false;
  return 'id' in value && Number.isSafeInteger(value.id) && Number(value.id) > 0
    && 'name' in value && typeof value.name === 'string'
    && 'type' in value && PLANET_TYPES.some((type) => type === value.type)
    && 'climate' in value && typeof value.climate === 'string'
    && 'resources' in value && typeof value.resources === 'number' && Number.isFinite(value.resources)
    && 'hasLife' in value && typeof value.hasLife === 'boolean';
}

@Service()
export class GalaxyStorage {
  readonly error = signal<string | undefined>(undefined);

  read(): Planet[] | undefined {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === null) return undefined;
      const value: unknown = JSON.parse(saved);
      if (!Array.isArray(value) || !value.every(isPlanet)
        || new Set(value.map((planet) => planet.id)).size !== value.length) {
        throw new Error('Invalid saved galaxy');
      }
      return value;
    } catch {
      this.error.set('Your saved galaxy could not be read. The starter planets are shown instead.');
      return undefined;
    }
  }

  write(planets: Planet[]): void {
    try {
      localStorage.setItem(KEY, JSON.stringify(planets));
    } catch {
      this.error.set('Your galaxy could not be saved. Changes will be lost on refresh.');
    }
  }
}
```

`core/services/galaxy.ts`

```ts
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
```

`app.html`

```html
<header class="app-header">
  <h1>🌌 {{ title }}</h1>
  <nav>
    <a routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
    <a routerLink="/planets" routerLinkActive="active">Planets</a>
    <a routerLink="/create" routerLinkActive="active">Create</a>
    <a routerLink="/discover" routerLinkActive="active">Discover</a>
    <a routerLink="/import" routerLinkActive="active">Import</a>
  </nav>
</header>

<main>
  @if (galaxy.storageError(); as message) {
    <p class="error" role="alert">{{ message }}</p>
  }
  <router-outlet />
</main>
```

## Level 2 - Try it yourself

Save an empty galaxy and refresh: it must stay empty.

## Level 3 - Challenge

Add an explicit Reset galaxy action; remove only the galaxy-builder-v1 key.

## Common mistakes

- Writing seed data before reading storage overwrites the saved galaxy.
- Never use localStorage.clear(): it also removes unrelated app data.

## Mission result

The galaxy survives a refresh.

**Wow moment:** Create a planet, refresh, and watch the galaxy remember it.

## Predict and verify

What happens if you create a planet and refresh?

<details><summary>Reveal after you try it</summary>

The validated saved galaxy is restored, including the new planet.

</details>

## Stuck?

```bash
./scripts/use-solution.sh --advanced 02
```

Reference solution: `solutions-advanced/02 - persistent galaxy/`. Slides: `slides-advanced/02 - persistent galaxy.pptx`.
