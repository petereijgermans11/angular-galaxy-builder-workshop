# Mission 23: Set jump coordinates

**Repair:** Route parameters

## Captain's briefing

A planet needs a shareable destination address.

**Mission metaphor:** URL id → input → planet page

**Concept:** `:id`, `withComponentInputBinding()` · **Time:** 15 min

**Goal:** Give every planet its own page at `/planets/2`.

## Why

A URL can carry data. With input binding the `:id` from the URL arrives as a normal `input()`, so you can bookmark or share a planet.

## How does :id reach a page?

The route `planets/:id` matches a URL such as `/planets/2`. With `withComponentInputBinding()`, the router can bind the `id` route parameter to the page's matching input. URL parameters are strings, so the page converts the value before comparing it with numeric ids.

The route can match even when no planet with that id exists. Handle that case in the page instead of assuming every URL identifies a valid planet; the advanced resolver step demonstrates a redirect.

Further reading: [Reading route state](https://angular.dev/guide/routing/read-route-state)

## Level 1 - Follow along

1. Add the route `planets/:id` with `loadComponent`.
2. Add `withComponentInputBinding()` to `provideRouter`.
3. Generate `PlanetPage` with `id = input.required<string>()`.
4. Find the planet in a `computed()` (the id is a string: use `Number(...)`).
5. Add a `Page` link (`[routerLink]`) to the planet card.

Code (added or changed lines are what matters):

`features/planets/planet-page/planet-page.ts`

```ts
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Galaxy } from '../../../core/services/galaxy';
import { PlanetDetail } from '../planet-detail/planet-detail';

@Component({
  imports: [PlanetDetail, RouterLink],
  selector: 'app-planet-page',
  templateUrl: './planet-page.html',
})
export class PlanetPage {
  private readonly galaxy = inject(Galaxy);

  // Filled from the :id in the URL by withComponentInputBinding()
  readonly id = input.required<string>();

  protected readonly planet = computed(() =>
    this.galaxy.planets().find((planet) => planet.id === Number(this.id())),
  );
}
```

`features/planets/planet-page/planet-page.html`

```html
<p><a class="btn secondary" routerLink="/planets">← Back to the galaxy</a></p>

@if (planet(); as planet) {
  <app-planet-detail [planet]="planet" />
} @else {
  <div class="panel">
    <h2>Planet not found 🛸</h2>
    <p class="muted">There is no planet with id {{ id() }} in your universe.</p>
  </div>
}
```

## Check your understanding

- Explain why a valid route can still display a planet-not-found message.

## Level 2 - Try it yourself

Open `/planets/99` and make the 'not found' message friendlier.

## Level 3 - Challenge

Add Previous / Next links to the neighbouring planets.

## Common mistakes

- Forgetting `withComponentInputBinding()` - the input stays empty.
- Comparing a string id with a number.

## Mission result

Each planet has its own page.

## Predict and verify

What happens for an unknown planet id?

<details><summary>Reveal after you try it</summary>

The page displays its not-found state.

</details>

## Stuck?

```bash
./scripts/use-solution.sh 23
```

Reference solution: `solutions/23 - route parameters/`. Slides: `slides/23 - route parameters.pptx`.
