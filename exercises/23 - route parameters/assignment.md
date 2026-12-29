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
5. Import `RouterLink` in `PlanetCard` and add a `Page` link (`[routerLink]`).

Code (added or changed lines are what matters):

`app.routes.ts`

```ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'dashboard',
    title: 'Dashboard',
    loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard),
  },
  {
    path: 'planets',
    title: 'Planet Explorer',
    loadComponent: () => import('./features/planets/planets').then((m) => m.Planets),
  },
  {
    path: 'planets/:id',
    title: 'Planet',
    loadComponent: () =>
      import('./features/planets/planet-page/planet-page').then((m) => m.PlanetPage),
  },
  {
    path: 'create',
    title: 'Create planet',
    loadComponent: () =>
      import('./features/planet-creator/planet-creator').then((m) => m.PlanetCreator),
  },
  {
    path: 'discover',
    title: 'Space discovery',
    loadComponent: () => import('./features/discovery/discovery').then((m) => m.Discovery),
  },
  { path: '**', redirectTo: 'dashboard' },
];
```

`app.config.ts`

```ts
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [provideBrowserGlobalErrorListeners(), provideRouter(routes, withComponentInputBinding())],
};
```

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

`features/planets/planet-card/planet-card.ts`

```ts
import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PLANET_EMOJI, Planet } from '../../../core/models/planet.model';

@Component({
  imports: [RouterLink],
  selector: 'app-planet-card',
  templateUrl: './planet-card.html',
})
export class PlanetCard {
  readonly planet = input.required<Planet>();
  readonly selected = output<Planet>();
  readonly removed = output<Planet>();
  protected emoji = PLANET_EMOJI;
}
```

`features/planets/planet-card/planet-card.html`

```html
<article class="planet-card" [class.life]="planet().hasLife">
  <div class="emoji">{{ emoji[planet().type] }}</div>
  <h3>{{ planet().name }}</h3>
  <p>Type: {{ planet().type }}</p>
  <p>Climate: {{ planet().climate }}</p>
  <p>Resources: {{ planet().resources }}</p>
  <p>Life: {{ planet().hasLife ? 'Yes! 👽' : 'None detected' }}</p>
  <div class="actions">
    <button class="secondary" (click)="selected.emit(planet())">View</button>
    <a class="btn secondary" [routerLink]="['/planets', planet().id]">Page</a>
    <button class="danger" (click)="removed.emit(planet())">Remove</button>
  </div>
</article>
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
