# Assignment 14: Route parameters

**Concept:** `:id`, `withComponentInputBinding()` · **Time:** 20 min

**Goal:** Give every planet its own URL.

## Why

The `:id` from the URL arrives as an `input()` when you enable input binding. Users can bookmark and share a planet.

## Level 1 - Follow along

1. `provideRouter(routes, withComponentInputBinding())`.
2. Generate `planet-page`, route `planets/:id`, `id = input.required<string>()`.
3. Find the planet in a `computed()`; show 'not found' otherwise.
4. Link from the list with `[routerLink]`.

Code (added or changed lines are what matters):

`features/planets/planet-page/planet-page.ts`

```ts
import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Planet } from '../../../core/models/planet.model';
import { Galaxy } from '../../../core/services/galaxy';
import { PlanetDetail } from '../planet-detail/planet-detail';

@Component({
  imports: [PlanetDetail, RouterLink],
  selector: 'app-planet-page',
  templateUrl: './planet-page.html',
})
export class PlanetPage {
  private readonly galaxy = inject(Galaxy);
  private readonly router = inject(Router);

  // Bound to the :id route parameter by withComponentInputBinding()
  readonly id = input.required<string>();

  protected readonly loading = this.galaxy.loading;
  protected readonly planet = computed(() =>
    this.galaxy.planets().find((planet) => planet.id === Number(this.id())),
  );

  protected onRemove(planet: Planet): void {
    this.galaxy.removePlanet(planet.id).subscribe(() => this.router.navigate(['/planets']));
  }
}
```

`features/planets/planet-page/planet-page.html`

```html
<p><a class="btn secondary" routerLink="/planets">← Back to the galaxy</a></p>

@if (loading()) {
  <p class="muted">Loading planet... 📡</p>
} @else if (planet(); as planet) {
  <app-planet-detail [planet]="planet" (remove)="onRemove(planet)" />
} @else {
  <div class="panel">
    <h2>Planet not found 🛸</h2>
    <p class="muted">There is no planet with id {{ id() }} in your universe.</p>
  </div>
}
```

## Level 2 - Try it yourself

Test the page with id 1.

## Level 3 - Challenge

Add a `canMatch`/resolver that redirects unknown ids to `/planets`.

## Common mistakes

- Comparing a string id with a number.
- Forgetting `withComponentInputBinding()`.

## Stuck?

```bash
./scripts/use-solution.sh --advanced 14
```

Reference solution: `solutions-advanced/14 - planet detail route/`. Slides: `slides-advanced/14 - planet detail route.pptx`.
