Assignment 9: Routing and navigation
====================================

> ## Turn the single page into a multi-page app with lazy-loaded routes

**Links**:
 - [Routing](https://angular.dev/guide/routing)
 - [Lazy loading](https://angular.dev/guide/routing/define-routes#lazy-loaded-components)

**Steps**:
 - Generate a `features/dashboard` component (a simple heading for now).
 - In `app.config.ts` make sure `provideRouter(routes)` is present.
 - Fill `app.routes.ts`:

   ```ts
   export const routes: Routes = [
     { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
     { path: 'dashboard', loadComponent: () => import('./features/dashboard/dashboard').then(m => m.Dashboard) },
     { path: 'planets', loadComponent: () => import('./features/planets/planets').then(m => m.Planets) },
     { path: '**', redirectTo: 'dashboard' },
   ];
   ```

   > `loadComponent` makes the browser download a page only when you visit it.
 - In `app.ts` import `RouterOutlet`, `RouterLink`, `RouterLinkActive`.
 - In `app.html` add a nav with `routerLink="/dashboard"` and `/planets` (use `routerLinkActive="active"`) and replace `<app-planets />` with `<router-outlet />`.
 - Update `app.spec.ts` (two nav links).

**Result**:
 - Navigating between Dashboard and Planets without a page reload; separate chunks in the network tab.

**Hints**:
 - Open DevTools → Network and click *Planets* for the first time.

**Bonus**:
 - Make the `**` route a small "Lost in space 🛸" page instead of a redirect.

**Solution**: `solutions/09 - routing and navigation`
