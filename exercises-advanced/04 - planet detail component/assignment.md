# Assignment 4: Detail component

**Concept:** Component, `input.required()` · **Time:** 15 min

**Goal:** Move the details panel into its own component.

## Why

Small components are easier to read, test and reuse. Data goes down through `input()`.

## Level 1 - Follow along

1. `ng generate component features/planets/planet-detail`.
2. Move the panel markup and add `planet = input.required<Planet>()`.
3. Use `<app-planet-detail [planet]="planet" />` and add it to `imports`.

Code (added or changed lines are what matters):

`features/planets/planet-detail/planet-detail.ts`

```ts
import { Component, input } from '@angular/core';
import { PLANET_EMOJI, Planet } from '../../../core/models/planet.model';

@Component({
  selector: 'app-planet-detail',
  templateUrl: './planet-detail.html',
})
export class PlanetDetail {
  readonly planet = input.required<Planet>();
  protected readonly emoji = PLANET_EMOJI;
}
```

`features/planets/planet-detail/planet-detail.html`

```html
<section class="panel">
  <h2>{{ emoji[planet().type] }} {{ planet().name }}</h2>
  <div>Id: {{ planet().id }}</div>
  <div>Type: {{ planet().type }}</div>
  <div>Climate: {{ planet().climate }}</div>
  <div>Resources: {{ planet().resources }}</div>
  <div>Life: {{ planet().hasLife ? 'Yes! 👽' : 'None detected' }}</div>

  @switch (planet().type) {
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
```

## Level 2 - Try it yourself

Show the detail component twice with different planets.

## Level 3 - Challenge

Add a `compact` input that hides the description.

## Common mistakes

- Not adding the component to `imports`.
- Reading `planet` instead of `planet()`.

## Stuck?

```bash
./scripts/use-solution.sh --advanced 04
```

Reference solution: `solutions-advanced/04 - planet detail component/`. Slides: `slides-advanced/04 - planet detail component.pptx`.
