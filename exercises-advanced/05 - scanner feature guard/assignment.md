# Mission 5: Secure the scanner hatch

**Repair:** Gate scanner navigation with canMatch

## Captain's briefing

An offline scanner should not open on navigation.

**Mission metaphor:** Navigation → canMatch → route

**Concept:** CanMatchFn, UrlTree, feature flag · **Time:** 15 min

**Goal:** Only open the discovery route when the scanner is online.

## Why

canMatch controls whether a route may match before its lazy page is loaded. This is a UI feature flag, not authorization: a real backend must enforce access itself.

## Level 1 - Follow along

1. Create MissionControl with discoveryEnabled = signal(true).
2. Add a CanMatchFn that returns true or a dashboard UrlTree.
3. Register it in canMatch on /discover.
4. Add a scanner toggle and an offline explanation to App.
5. Test online navigation, offline redirect and re-enabling the scanner.

Code (added or changed lines are what matters):

`core/services/mission-control.ts`

```ts
import { Service, signal } from '@angular/core';

@Service()
export class MissionControl {
  readonly discoveryEnabled = signal(true);
}
```

`features/discovery/discovery.guard.ts`

```ts
import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { MissionControl } from '../../core/services/mission-control';

// A UI feature flag, not server-side authorization.
export const discoveryEnabled: CanMatchFn = () =>
  inject(MissionControl).discoveryEnabled()
    ? true
    : inject(Router).createUrlTree(['/dashboard']);
```

`app.routes.ts`

```ts
import { Routes } from '@angular/router';
import { planetResolver } from './features/planets/planet-page/planet.resolver';
import { discoveryEnabled } from './features/discovery/discovery.guard';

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
    canMatch: [discoveryEnabled],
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

`app.html`

```html
<header class="app-header">
  <h1>🌌 {{ title }}</h1>
  <nav>
    <a routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
    <a routerLink="/planets" routerLinkActive="active">Planets</a>
    <a routerLink="/create" routerLinkActive="active">Create</a>
    <a routerLink="/discover" routerLinkActive="active">Discover</a>
    <a routerLink="/import" routerLinkActive="active">Import</a>
  </nav>
</header>

<main>
  <button class="secondary" (click)="mission.discoveryEnabled.set(!mission.discoveryEnabled())">
    Scanner: {{ mission.discoveryEnabled() ? 'online' : 'offline' }} (toggle)
  </button>
  @if (!mission.discoveryEnabled()) {
    <p class="muted">The scanner is offline. Discover links redirect to the dashboard.</p>
  }
  @if (galaxy.storageError(); as message) {
    <p class="error" role="alert">{{ message }}</p>
  }
  <router-outlet />
</main>
```

## Level 2 - Try it yourself

Turn the scanner off and click Discover.

## Level 3 - Challenge

Hide the Discover nav link while offline, but keep the guard for direct URLs.

## Common mistakes

- false lets the router try another matching route; use UrlTree for an explicit redirect.
- The guard runs on navigation; it does not eject an already-open page.

## Mission result

The offline scanner redirects new visits.

## Predict and verify

Does turning the scanner off eject an already open page?

<details><summary>Reveal after you try it</summary>

No. The guard checks subsequent navigation; it is not backend authorization.

</details>

## Stuck?

```bash
./scripts/use-solution.sh --advanced 05
```

Reference solution: `solutions-advanced/05 - scanner feature guard/`. Slides: `slides-advanced/05 - scanner feature guard.pptx`.
