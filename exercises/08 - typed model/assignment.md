# Mission 8: Standardize the logbook

**Repair:** A typed model

## Captain's briefing

Inconsistent planet records can confuse the crew.

**Mission metaphor:** Planet model → type check → data

**Concept:** TypeScript interface · **Time:** 10 min

**Goal:** Describe what a planet looks like.

## Why

An interface gives autocomplete and compile errors for typos. The bug shows up in your editor, not in front of the audience.

## TypeScript vs runtime validation

`Planet` describes the expected properties and types of a planet. `Planet[]` lets TypeScript check the array and provides editor completion. `PlanetType` narrows the allowed type values; an optional property can be absent.

**TypeScript interface = compile-time checking.** An interface is erased at runtime. **`JSON.parse()` = parsing, not validation:** it parses JSON syntax but does not validate the resulting value against the `Planet` shape.

In a real Angular application, an API response is not guaranteed to match `Planet` just because the response has that TypeScript type. When its structure must be guaranteed, validate external data at runtime, for example with a Zod or Ajv schema, and handle invalid responses explicitly. These libraries are examples, not required dependencies for this step.

Further reading: [TypeScript object types](https://www.typescriptlang.org/docs/handbook/2/objects.html) · [Zod](https://zod.dev/) · [Ajv](https://ajv.js.org/)

## Level 1 - Follow along

1. Create `core/models/planet.model.ts` with `Planet`, `PlanetType` and `PLANET_EMOJI`.
2. Type the array: `planets: Planet[] = [...]`.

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
import { Component } from '@angular/core';
import { PLANET_EMOJI, Planet } from './core/models/planet.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected title = 'Galaxy Builder';
  protected emoji = PLANET_EMOJI;

  protected planets: Planet[] = [
    { id: 1, name: 'Earth', type: 'Terrestrial', climate: 'Temperate', resources: 100, hasLife: true },
    { id: 2, name: 'Mars', type: 'Desert', climate: 'Dry', resources: 50, hasLife: false },
    { id: 3, name: 'Neptune', type: 'Ice', climate: 'Frozen', resources: 75, hasLife: false },
    { id: 4, name: 'Jupiter', type: 'Gas Giant', climate: 'Stormy', resources: 90, hasLife: false },
  ];
}
```

## Check your understanding

- Explain why neither a TypeScript interface nor `JSON.parse()` validates the shape of an API response.

## Level 2 - Try it yourself

Add a new optional field `moons?: number` to the model.

## Level 3 - Challenge

Make a typo in a `type` value and read the compiler error.

## Common mistakes

- Importing from the wrong relative path.
- Using `any`.

## Mission result

Planet records gain a typed contract.

## Predict and verify

Will a TypeScript interface validate JSON at runtime?

<details><summary>Reveal after you try it</summary>

No. It checks TypeScript during development; external data needs runtime validation.

</details>

## Stuck?

```bash
./scripts/use-solution.sh 08
```

Reference solution: `solutions/08 - typed model/`. Slides: `slides/08 - typed model.pptx`.
