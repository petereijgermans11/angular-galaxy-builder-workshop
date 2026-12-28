# Mission 11: Repair the live radar

**Repair:** Signals - why and how

## Captain's briefing

A delayed discovery can fail to appear in the zoneless view.

**Mission metaphor:** Timer → signal update → view

**Concept:** `signal()`, `.set()`, `.update()` · **Time:** 25 min

**Goal:** Fix a real bug: a change that does not show up.

## First: reproduce the bug (before signals)

Start with your step 10 code: keep `planets` as a plain array and do not add signals yet. This experiment assumes the workshop's default zoneless Angular configuration.

Add this method inside the `App` class in `src/app/app.ts`:

```ts
protected discoverLater(): void {
  setTimeout(() => {
    const id = Math.max(0, ...this.planets.map(planet => planet.id)) + 1;
    this.planets.push({
      id, name: 'Kepler', type: 'Terrestrial',
      climate: 'Temperate', resources: 80, hasLife: false,
    });
    console.log('Planet added; count:', this.planets.length);
  }, 1500);
}
```

Add this button in `src/app/app.html`, below the planet count:

```html
<button (click)="discoverLater()">Discover a planet (takes 1.5s)</button>
```

1. Open the browser's developer console and click **Discover a planet**.
2. Wait 1.5 seconds without clicking anywhere in the app. The console shows that the array count increased, but the displayed count and cards stay unchanged.
3. Click **View** on an existing card. Angular handles that event and the missing planet appears: the data changed earlier, but the view was not notified.
4. Reload the page to reset the experiment. Now continue with the signal fix below.

## Why

In this zoneless app, a template event notifies Angular, but a plain array mutation inside a timer does not. Updating a signal read by the template notifies Angular.

## Signals and lifecycle hooks

A signal stores a current value. Read it with `()`, replace it with `set()` or derive a replacement with `update()`. When the template reads a signal, Angular tracks that dependency and can schedule a view update when it changes.

Returning a new array from `update()` changes the reference. Mutating the existing array and returning that same reference does not normally notify signal consumers. Signals do not replace lifecycle hooks: `ngOnInit` and other hooks still have uses, but a static initial value can be declared directly without `ngOnInit`.

Further reading: [Signals](https://angular.dev/guide/signals) · [Component lifecycle](https://angular.dev/guide/components/lifecycle)

## Level 1 - Follow along

1. First run the plain-array experiment and observe the stale screen.
2. Replace the plain array with `signal<Planet[]>([...])` and make `selectedPlanet` a signal.
3. Use `planets()` and `selectedPlanet()` in the template; use `.set()` / `.update()` in methods.
4. For the complete solution, add `NewPlanet` to the model and create `planet-generator.ts` as shown.
5. Repeat the experiment: the new planet appears after 1.5 s without another click.

Code (added or changed lines are what matters):

`core/models/planet.model.ts`

```ts
export type PlanetType = 'Terrestrial' | 'Gas Giant' | 'Ice' | 'Desert';

export interface Planet {
  id: number;
  name: string;
  type: PlanetType;
  climate: string;
  resources: number;
  hasLife: boolean;
}

export const PLANET_TYPES: PlanetType[] = ['Terrestrial', 'Gas Giant', 'Ice', 'Desert'];

export const PLANET_EMOJI: Record<PlanetType, string> = {
  Terrestrial: '🌍',
  'Gas Giant': '🪐',
  Ice: '🧊',
  Desert: '🏜️',
};

export type NewPlanet = Omit<Planet, 'id'>;
```

`core/planet-generator.ts`

```ts
import { NewPlanet, PLANET_TYPES } from './models/planet.model';

const NAMES = ['Kepler-22b', 'Pandora', 'Nexus', 'Zorion', 'Atlantis', 'Vulcan', 'Solaris', 'Hoth'];
const CLIMATES = ['Stormy', 'Frozen', 'Scorching', 'Temperate', 'Toxic', 'Windy'];

function randomItem<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export function randomPlanet(): NewPlanet {
  return {
    name: randomItem(NAMES),
    type: randomItem(PLANET_TYPES),
    climate: randomItem(CLIMATES),
    resources: Math.floor(Math.random() * 100) + 1,
    hasLife: Math.random() < 0.2,
  };
}
```

`app.ts`

```ts
import { Component, signal } from '@angular/core';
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
  <h2>Discovered planets: {{ planets().length }}</h2>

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

## Check your understanding

- Explain why returning the same mutated array may not notify signal consumers.

## Level 2 - Try it yourself

Turn another piece of state into a signal and read it with `()`.

## Level 3 - Challenge

Explain in one sentence why `planets.update(p => [...p, x])` works and `p.push(x)` does not.

## Common mistakes

- Forgetting `()` in the template.
- Mutating with `push` inside `update`.

## Mission result

A delayed planet appears on the radar.

**Wow moment:** Wait 1.5 seconds: a new planet appears without reloading.

## Predict and verify

After switching to a signal, what happens after 1.5 seconds?

<details><summary>Reveal after you try it</summary>

A new immutable signal value notifies Angular and the planet appears.

</details>

**Mission reward:** [Light up the radar](../extra/radar-reward.md) (optional, about 5 minutes).

## Stuck?

```bash
./scripts/use-solution.sh 11
```

Reference solution: `solutions/11 - signals/`. Slides: `slides/11 - signals.pptx`.
