# Mission 4: No jump without coordinates

**Repair:** Resolve the planet before navigation

## Captain's briefing

A planet page can receive an unknown destination.

**Mission metaphor:** Coordinates → resolver → page

**Concept:** ResolveFn, RedirectCommand, resolved input · **Time:** 20 min

**Goal:** Resolve a valid planet before displaying its page; redirect unknown ids.

## Why

A resolver prepares route data. withComponentInputBinding binds the resolved planet to an input. Here it reads local state; no unnecessary HTTP request.

## Level 1 - Follow along

1. Add planetResolver: find the planet using the :id.
2. Return a RedirectCommand to /planets when the id is unknown.
3. Add resolve: { planet: planetResolver } to the existing detail route.
4. Replace the page's id lookup with input.required<Planet>().
5. Test valid ids, unknown ids and navigation from /planets/1 to /planets/2.

Code (added or changed lines are what matters):

`features/planets/planet-page/planet.resolver.ts`

```ts
import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { Planet } from '../../../core/models/planet.model';
import { Galaxy } from '../../../core/services/galaxy';

export const planetResolver: ResolveFn<Planet> = (route) => {
  const galaxy = inject(Galaxy);
  const router = inject(Router);
  const id = Number(route.paramMap.get('id'));
  const planet = galaxy.planets().find((planet) => planet.id === id);
  return planet ?? new RedirectCommand(router.parseUrl('/planets'));
};
```

`app.routes.ts`

```ts
import { Routes } from '@angular/router';
import { planetResolver } from './features/planets/planet-page/planet.resolver';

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
    resolve: { planet: planetResolver },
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
  {
    path: 'import',
    title: 'Import planets',
    loadComponent: () => import('./features/import/import').then((m) => m.Import),
  },
  { path: '**', redirectTo: 'dashboard' },
];
```

`features/planets/planet-page/planet-page.ts`

```ts
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Planet } from '../../../core/models/planet.model';
import { PlanetDetail } from '../planet-detail/planet-detail';

@Component({
  imports: [PlanetDetail, RouterLink],
  selector: 'app-planet-page',
  templateUrl: './planet-page.html',
})
export class PlanetPage {
  // Resolved route data is bound to this input before the page is displayed.
  readonly planet = input.required<Planet>();
}
```

`features/planets/planet-page/planet-page.html`

```html
<p><a class="btn secondary" routerLink="/planets">← Back to the galaxy</a></p>

<app-planet-detail [planet]="planet()" />
```

## Level 2 - Try it yourself

Open /planets/99 and verify that it redirects to the list.

## Level 3 - Challenge

Resolve from an HTTP endpoint and add explicit error recovery.

## Common mistakes

- Resolver key and input name must match.
- URL parameters are strings; convert the id to a number.

## Mission result

Valid jumps open the correct planet.

## Predict and verify

What happens when you open /planets/99?

<details><summary>Reveal after you try it</summary>

The resolver redirects to the planets list when that id is unknown.

</details>

**Mission reward:** [Bring your galaxy to life](../orbit-reward.md) (optional, about 15 minutes).

## Stuck?

```bash
./scripts/use-solution.sh --advanced 04
```

Reference solution: `solutions-advanced/04 - resolved planet pages/`. Slides: `slides-advanced/04 - resolved planet pages.pptx`.
