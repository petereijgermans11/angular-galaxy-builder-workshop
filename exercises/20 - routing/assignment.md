# Mission 20: Open the station doors

**Repair:** Routing

## Captain's briefing

The dashboard and planet consoles need their own addresses.

**Mission metaphor:** URL → router → outlet

**Concept:** `provideRouter`, `RouterLink`, lazy routes · **Time:** 20 min

**Goal:** Split the app into Dashboard / Planets / Create pages.

## Why

Pages need URLs so users can bookmark and share. Lazy routes load code only when needed, and the service keeps the data when you navigate.

## How does navigation render a page?

`provideRouter(routes)` installs the route configuration. Each route maps a URL path to a component; `loadComponent` loads that standalone page when the route is activated. `<router-outlet>` is the placeholder where the router displays the matched page.

`routerLink` navigates through Angular's router. A default redirect with `pathMatch: 'full'` matches the empty URL exactly; a final `**` route handles unmatched paths. Routes are matched in order, so put the wildcard after specific routes. Root-provided galaxy state remains available as routed components are replaced.

Further reading: [Routing](https://angular.dev/guide/routing)

## Level 1 - Follow along

1. Create `app.routes.ts` with `loadComponent` per route.
2. `provideRouter(routes)` in `app.config.ts`.
3. Import `RouterLink`, `RouterLinkActive` and `RouterOutlet` in `App` and add them to its `imports`.
4. `App` gets `<nav>` with `routerLink` and `<router-outlet />`.
5. Move the statistics into a new `Dashboard`.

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
    path: 'create',
    title: 'Create planet',
    loadComponent: () =>
      import('./features/planet-creator/planet-creator').then((m) => m.PlanetCreator),
  },
  { path: '**', redirectTo: 'dashboard' },
];
```

`app.ts`

```ts
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected title = 'Galaxy Builder';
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
  </nav>
</header>

<main>
  <router-outlet />
</main>
```

`features/dashboard/dashboard.ts`

```ts
import { Component, inject } from '@angular/core';
import { PLANET_EMOJI } from '../../core/models/planet.model';
import { Galaxy } from '../../core/services/galaxy';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  protected galaxy = inject(Galaxy);
  protected emoji = PLANET_EMOJI;
}
```

## Check your understanding

- Explain why the wildcard route belongs after the specific routes.

## Level 2 - Try it yourself

Add a redirect from `''` to `dashboard` and a `**` fallback.

## Level 3 - Challenge

Give every route a `title`.

## Common mistakes

- Forgetting `RouterOutlet` in `imports`.
- Leading slash mixups in `routerLink`.

## Mission result

You can navigate between station consoles.

## Predict and verify

Does navigation erase the root service's state?

<details><summary>Reveal after you try it</summary>

No. Route components change while the root service remains.

</details>

## Stuck?

```bash
./scripts/use-solution.sh 20
```

Reference solution: `solutions/20 - routing/`. Slides: `slides/20 - routing.pptx`.
