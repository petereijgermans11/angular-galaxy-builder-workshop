# Assignment 9: Routing

**Concept:** Lazy routes, `RouterLink` · **Time:** 20 min

**Goal:** Turn one page into a multi-page app.

## Why

Pages need URLs. `loadComponent` downloads a page only when it is visited.

## Level 1 - Follow along

1. Generate `features/dashboard`.
2. Fill `app.routes.ts` with redirect, dashboard, planets and `**`.
3. `App` imports `RouterOutlet`, `RouterLink`, `RouterLinkActive` and gets a nav + `<router-outlet />`.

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
  { path: '**', redirectTo: 'dashboard' },
];
```

`app.html`

```html
<header class="app-header">
  <h1>🌌 {{ title() }}</h1>
  <nav>
    <a routerLink="/dashboard" routerLinkActive="active" ariaCurrentWhenActive="page">Dashboard</a>
    <a routerLink="/planets" routerLinkActive="active" ariaCurrentWhenActive="page">Planets</a>
  </nav>
</header>

<main>
  <router-outlet />
</main>
```

## Level 2 - Try it yourself

Update `app.spec.ts` for the two nav links.

## Level 3 - Challenge

Make `**` a 'Lost in space' page.

## Common mistakes

- Forgetting `RouterOutlet` in `imports`.
- Missing `pathMatch: 'full'`.

## Stuck?

```bash
./scripts/use-solution.sh --advanced 09
```

Reference solution: `solutions-advanced/09 - routing and navigation/`. Slides: `slides-advanced/09 - routing and navigation.pptx`.
