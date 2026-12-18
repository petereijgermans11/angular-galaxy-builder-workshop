# Assignment 6: Container component

**Concept:** Smart vs. presentational · **Time:** 15 min

**Goal:** Move list and detail into a `Planets` container.

## Why

`App` should be a shell. The container owns state; list and detail only show data and emit events.

## Level 1 - Follow along

1. Generate `features/planets`.
2. Move the signals, the method, the list and the detail into it.
3. `App` becomes a header + `<app-planets />`.

Code (added or changed lines are what matters):

`app.html`

```html
<header class="app-header">
  <h1>🌌 {{ title() }}</h1>
</header>

<main>
  <app-planets />
</main>
```

`features/planets/planets.ts`

```ts
import { Component, OnInit, signal } from '@angular/core';
import { Planet } from '../../core/models/planet.model';
import { PlanetDetail } from './planet-detail/planet-detail';
import { PlanetList } from './planet-list/planet-list';

@Component({
  imports: [PlanetDetail, PlanetList],
  selector: 'app-planets',
  templateUrl: './planets.html',
})
export class Planets implements OnInit {
  protected readonly planets = signal<Planet[]>([]);
  protected readonly selectedPlanet = signal<Planet | undefined>(undefined);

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

## Level 2 - Try it yourself

Run `npm test` and fix `app.spec.ts`.

## Level 3 - Challenge

Draw the component tree.

## Common mistakes

- Leaving duplicated code in `App`.
- Forgetting to update the spec.

## Stuck?

```bash
./scripts/use-solution.sh --advanced 06
```

Reference solution: `solutions-advanced/06 - organize components/`. Slides: `slides-advanced/06 - organize components.pptx`.
