# Assignment 1: HttpClient, interceptor & recovery

**Concept:** HttpClient, HttpInterceptorFn, finalize · **Time:** 25 min

**Goal:** Replace httpResource with an explicit request pipeline and a working retry button.

## Why

httpResource is convenient for reads. HttpClient gives explicit control over subscriptions. An interceptor adds shared request behavior; the page owns the user-facing error and retry.

## Level 1 - Follow along

1. Start from advanced 00 (= main 24). Keep the existing JSON endpoint.
2. Replace httpResource in Import with HttpClient plus planets/loading/error signals.
3. Subscribe with next and error; finalize clears loading, takeUntilDestroyed cancels on navigation.
4. Add the telescope interceptor and register it with withInterceptors.
5. Show an error and Try again button. Test a 500 response followed by a successful retry.

Code (added or changed lines are what matters):

`core/http/telescope.interceptor.ts`

```ts
import { HttpInterceptorFn } from '@angular/common/http';

export const telescopeInterceptor: HttpInterceptorFn = (request, next) =>
  next(request.url === 'extra-planets.json'
    ? request.clone({ setHeaders: { 'X-Telescope': 'Galaxy Builder' } })
    : request);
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
import { HttpClient } from '@angular/common/http';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';
import { NewPlanet, PLANET_EMOJI } from '../../core/models/planet.model';
import { Galaxy } from '../../core/services/galaxy';

@Component({
  selector: 'app-import',
  templateUrl: './import.html',
})
export class Import {
  private galaxy = inject(Galaxy);
  private http = inject(HttpClient);
  private destroyRef = inject(DestroyRef);

  protected emoji = PLANET_EMOJI;
  protected imported = signal(false);

  protected planets = signal<NewPlanet[]>([]);
  protected loading = signal(false);
  protected error = signal<string | undefined>(undefined);

  constructor() {
    this.load();
  }

  protected load(): void {
    if (this.loading()) return;
    this.loading.set(true);
    this.error.set(undefined);
    this.http.get<NewPlanet[]>('extra-planets.json')
      .pipe(
        finalize(() => this.loading.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (planets) => this.planets.set(planets),
        error: () => this.error.set('Could not load the planets. Please try again.'),
      });
  }

  protected addAll(): void {
    if (this.imported() || this.loading() || this.error()) return;
    this.planets().forEach((planet) => this.galaxy.addPlanet(planet));
    this.imported.set(true);
  }
}
```

`features/import/import.html`

```html
<h2>Import planets 📡</h2>
<p class="muted">Planets found by a telescope, loaded over HTTP from a JSON file.</p>

@if (loading()) {
  <p class="muted">Loading... 📡</p>
} @else if (error(); as message) {
  <p class="error">{{ message }}</p>
  <button (click)="load()">Try again</button>
} @else {
  <ul class="planet-list">
    @for (planet of planets(); track planet.name) {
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

## Level 2 - Try it yourself

Change the telescope header and verify it with HttpTestingController.

## Level 3 - Challenge

Add one retry for transient server errors, but do not retry a 404.

## Common mistakes

- Returning an empty list on error hides the failure.
- No subscription means no request. Never put a secret API key in a browser interceptor.

## Stuck?

```bash
./scripts/use-solution.sh --advanced 01
```

Reference solution: `solutions-advanced/01 - http interceptor and errors/`. Slides: `slides-advanced/01 - http interceptor and errors.pptx`.
