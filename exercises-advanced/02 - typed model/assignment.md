# Assignment 2: A typed model

**Concept:** Interface, union type · **Time:** 10 min

**Goal:** Replace `any` by a real `Planet` type.

## Why

A union type makes typos impossible (`'Deserts'` is a compile error) and gives autocomplete everywhere.

## Level 1 - Follow along

1. Create `core/models/planet.model.ts` with `PlanetType`, `Planet` and `PLANET_EMOJI`.
2. Use `signal<Planet[]>([])` and give every planet `hasLife`.
3. Show `{{ emoji[planet.type] }}` before the name.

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
```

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
  protected readonly emoji = PLANET_EMOJI;

  ngOnInit(): void {
    this.planets.set([
      { id: 1, name: 'Earth', type: 'Terrestrial', climate: 'Temperate', resources: 100, hasLife: true },
      { id: 2, name: 'Mars', type: 'Desert', climate: 'Dry', resources: 50, hasLife: false },
      { id: 3, name: 'Neptune', type: 'Ice', climate: 'Frozen', resources: 75, hasLife: false },
      { id: 4, name: 'Jupiter', type: 'Gas Giant', climate: 'Stormy', resources: 90, hasLife: false },
    ]);
  }
}
```

## Level 2 - Try it yourself

Add a `population` property. Where does TypeScript complain?

## Level 3 - Challenge

Make `PlanetType` a fifth type and fix every error.

## Common mistakes

- Using `string` instead of the union type.
- Wrong relative import path.

## Stuck?

```bash
./scripts/use-solution.sh --advanced 02
```

Reference solution: `solutions-advanced/02 - typed model/`. Slides: `slides-advanced/02 - typed model.pptx`.
