Assignment 14: Planet detail route
==================================

> ## One URL per planet: route parameters with component input binding

**Links**:
 - [Route params as inputs](https://angular.dev/guide/routing/common-router-tasks#getting-route-information-with-inputs)

**Steps**:
 - In `app.config.ts` use `provideRouter(routes, withComponentInputBinding())`.
 - Generate `features/planets/planet-page` and add the route `planets/:id`.
 - Give it `readonly id = input.required<string>()` (the route parameter arrives as an input!).
 - Compute the planet: `planet = computed(() => galaxy.planets().find(p => p.id === Number(this.id())))`.
 - Template: `@if (planet(); as p) { <app-planet-detail ...> } @else { <p>Planet not found</p> }` and a back link.
 - In the planet list add a link `[routerLink]="['/planets', planet.id]"`.
 - Test: render the page with id 1 and check the name.

**Result**:
 - Each planet has its own bookmarkable URL (`/planets/3`). Reload works, because the data is loaded by the service.

**Hints**:
 - Route params are strings, convert to number.

**Bonus**:
 - Add a `canMatch`/resolver that redirects unknown ids to `/planets`.

**Solution**: `solutions/14 - planet detail route` (= final app)
