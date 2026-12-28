# Mission 1: The telescope is malfunctioning

**Repair:** Log telescope requests & retry

## Captain's briefing

The telescope request can fail without a clear way to recover.

**Mission metaphor:** Request → timing log → telescope

**Concept:** HttpInterceptorFn, finalize, httpResource.reload() · **Time:** 15 min

**Goal:** Measure requests and recover from an error without replacing httpResource.

## Why

The interceptor applies shared behavior to every request in one place. Import keeps httpResource for loading, errors and retry. provideHttpClient configures the HTTP infrastructure; it does not mean the component injects HttpClient or subscribes manually.

## Level 1 - Follow along

1. Keep Import's httpResource and the bundled JSON endpoint.
2. Create telescopeInterceptor: capture Date.now(), call next(req), log elapsed time with finalize.
3. Register it: provideHttpClient(withInterceptors([telescopeInterceptor])).
4. In the existing error branch, add a Try again button calling found.reload().

Code (added or changed lines are what matters):

`core/http/telescope.interceptor.ts`

```ts
import { HttpInterceptorFn } from '@angular/common/http';
import { finalize } from 'rxjs';

export const telescopeInterceptor: HttpInterceptorFn = (req, next) => {
  const start = Date.now();

  return next(req).pipe(
    finalize(() => console.log(`📡 ${req.url}: ${Date.now() - start} ms`)),
  );
};
```

`app.config.ts`

```ts
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import { telescopeInterceptor } from './core/http/telescope.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptors([telescopeInterceptor])),
    provideRouter(routes, withComponentInputBinding()),
  ],
};
```

`features/import/import.ts`

```ts
import { httpResource } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { NewPlanet, PLANET_EMOJI } from '../../core/models/planet.model';
import { Galaxy } from '../../core/services/galaxy';

@Component({
  selector: 'app-import',
  templateUrl: './import.html',
})
export class Import {
  private galaxy = inject(Galaxy);

  protected emoji = PLANET_EMOJI;
  protected imported = signal(false);

  protected found = httpResource<NewPlanet[]>(() => 'extra-planets.json');

  protected addAll(): void {
    this.found.value()?.forEach((planet) => this.galaxy.addPlanet(planet));
    this.imported.set(true);
  }
}
```

`features/import/import.html`

```html
<h2>Import planets 📡</h2>
<p class="muted">Planets found by a telescope, loaded over HTTP from a JSON file.</p>

@if (found.isLoading()) {
  <p class="muted">Loading... 📡</p>
} @else if (found.error()) {
  <p class="error">Could not load the planets.</p>
  <button (click)="found.reload()">Try again 🔁</button>
} @else {
  <ul class="planet-list">
    @for (planet of found.value(); track planet.name) {
      <li>
        <span>{{ emoji[planet.type] }} {{ planet.name }}</span>
        <span class="muted">{{ planet.type }} · {{ planet.resources }} resources</span>
      </li>
    }
  </ul>
  <button (click)="addAll()" [disabled]="imported()">
    {{ imported() ? 'Added!' : 'Add all to my galaxy' }}
  </button>
}
```

## Test the repair

1. Open Import and Console: look for '📡 extra-planets.json: ... ms'.
2. In Chrome DevTools Network, right-click the JSON request and choose Block request URL. Reload the page; the error and retry button appear.
3. Remove the block and click Try again: planets appear without refreshing the page.

## Level 2 - Try it yourself

Block extra-planets.json in DevTools, reload Import, then unblock and click Try again.

## Level 3 - Challenge

Log failed requests separately with tap({ error: ... }) while keeping the error visible on the page.

## Common mistakes

- Adding a manual subscription or duplicate loading/error signals is unnecessary.
- finalize logs completion, error or cancellation; the duration log alone does not mean success.

## Mission result

The telescope logs requests and recovers without a page refresh.

## Predict and verify

What happens after a failed request and a successful retry?

<details><summary>Reveal after you try it</summary>

The error is shown first; found.reload() loads the planets after recovery. Both requests log their duration.

</details>

## Stuck?

```bash
./scripts/use-solution.sh --advanced 01
```

Reference solution: `solutions-advanced/01 - http interceptor and errors/`. Slides: `slides-advanced/01 - http interceptor and errors.pptx`.
