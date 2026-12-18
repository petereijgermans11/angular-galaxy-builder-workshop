# Assignment 5: List component

**Concept:** `output()` · **Time:** 15 min

**Goal:** Let the list tell the parent which planet was clicked.

## Why

Data goes down with `input()`, events go up with `output()`. The list does not own the selection.

## Level 1 - Follow along

1. Generate `features/planets/planet-list` and move the `<ul>` there.
2. Add `planets = input.required<Planet[]>()` and `planetSelected = output<Planet>()`.
3. Parent: `(planetSelected)="onPlanetSelected($event)"`.

Code (added or changed lines are what matters):

`features/planets/planet-list/planet-list.ts`

```ts
import { Component, input, output } from '@angular/core';
import { PLANET_EMOJI, Planet } from '../../../core/models/planet.model';

@Component({
  selector: 'app-planet-list',
  templateUrl: './planet-list.html',
})
export class PlanetList {
  readonly planets = input.required<Planet[]>();
  readonly selectedPlanet = input<Planet | undefined>();
  readonly planetSelected = output<Planet>();

  protected readonly emoji = PLANET_EMOJI;
}
```

`features/planets/planet-list/planet-list.html`

```html
<div class="planet-grid">
  @for (planet of planets(); track planet.id) {
    <article
      class="planet-card"
      [class.selected]="planet.id === selectedPlanet()?.id"
      (click)="planetSelected.emit(planet)"
    >
      <div class="emoji">{{ emoji[planet.type] }}</div>
      <h3>{{ planet.name }}</h3>
      <span class="badge">{{ planet.type }}</span>
      <p class="muted">{{ planet.climate }} · {{ planet.resources }} resources</p>
    </article>
  } @empty {
    <p class="muted">No planets discovered yet!</p>
  }
</div>
```

## Level 2 - Try it yourself

Highlight the selected planet with an extra `selectedId` input.

## Level 3 - Challenge

Add a second output for removing.

## Common mistakes

- Calling `emit()` without a value.
- Forgetting `$event`.

## Stuck?

```bash
./scripts/use-solution.sh --advanced 05
```

Reference solution: `solutions-advanced/05 - planet list component/`. Slides: `slides-advanced/05 - planet list component.pptx`.
