# Mission 24: Receive the telescope feed

**Repair:** HTTP with httpResource (optional)

## Captain's briefing

The station needs planets from outside its local logbook.

**Mission metaphor:** JSON → httpResource → view

**Concept:** `provideHttpClient`, `httpResource` · **Time:** 15 min

**Goal:** Load planets from a JSON file over HTTP.

## Why

Real apps get data from a server. `httpResource` turns a request into signals (`isLoading`, `error`, `value`), so it fits the rest of your signal-based app.

## httpResource or HttpClient?

`httpResource` exposes an HTTP read through resource signals such as `isLoading()`, `error()` and `value()`. It uses Angular's HTTP infrastructure and starts its request eagerly; unlike `HttpClient`, it does not require a manual subscription. Always render loading and error states instead of interpreting them as an empty successful result.

The request function can read signals: changes to its tracked dependencies can trigger a new request. `reload()` requests a refresh. This workshop uses a static URL and bundled JSON. For mutations such as POST or PUT, prefer `HttpClient`; it also fits explicit RxJS pipelines and error handling.

The `NewPlanet[]` generic is a TypeScript expectation, not runtime validation of JSON. Validate external data separately where needed.

Further reading: [httpResource](https://angular.dev/guide/http/http-resource)

## Level 1 - Follow along

1. Add `provideHttpClient()` to `app.config.ts`.
2. Put `extra-planets.json` in the `public/` folder.
3. `found = httpResource<NewPlanet[]>(() => 'extra-planets.json')`.
4. Template: `found.isLoading()`, `found.error()`, `found.value()`.
5. Add a route `/import` and a nav link.

Code (added or changed lines are what matters):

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

  // One line = request + loading + error + value, all as signals.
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

## Check your understanding

- Explain why a failed request should not be displayed as a successful empty list.

## Level 2 - Try it yourself

Add a fourth planet to the JSON file.

## Level 3 - Challenge

Compare with `HttpClient` + `toSignal()`. When would you pick which?

## Common mistakes

- Forgetting `provideHttpClient()`.
- Wrong file path - it is served from the root, not from `src/`.

## Mission result

The telescope feed can import planets.

## Predict and verify

What should the console show when the request fails?

<details><summary>Reveal after you try it</summary>

It shows the error state rather than treating failure as an empty result.

</details>

## Stuck?

```bash
./scripts/use-solution.sh 24
```

Reference solution: `solutions/24 - http resource/`. Slides: `slides/24 - http resource.pptx`.
