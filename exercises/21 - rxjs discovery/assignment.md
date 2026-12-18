# Assignment 21: RxJS - Space discovery

**Concept:** Observables, `timer`, `pipe`, `takeUntilDestroyed` · **Time:** 25 min

**Goal:** Discover planets with an asynchronous stream.

## Why

Anything that happens over time - requests, timers, websockets - is a stream. RxJS gives operators to transform it. Signals hold *state*, RxJS describes *events over time*.

## Level 1 - Follow along

1. Create `features/discovery` and route `/discover`.
2. `timer(1500).pipe(map(() => randomPlanet()), finalize(...), takeUntilDestroyed())`.
3. On `subscribe` add the planet to `Galaxy`.
4. Show a spinner while `scanning()`; list the discoveries.

Code (added or changed lines are what matters):

`features/discovery/discovery.ts`

```ts
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize, map, timer } from 'rxjs';
import { NewPlanet, PLANET_EMOJI } from '../../core/models/planet.model';
import { randomPlanet } from '../../core/planet-generator';
import { Galaxy } from '../../core/services/galaxy';

@Component({
  selector: 'app-discovery',
  templateUrl: './discovery.html',
})
export class Discovery {
  private galaxy = inject(Galaxy);
  private destroyRef = inject(DestroyRef);

  protected emoji = PLANET_EMOJI;
  protected scanning = signal(false);
  protected discoveries = signal<NewPlanet[]>([]);

  protected scan(): void {
    if (this.scanning()) {
      return;
    }
    this.scanning.set(true);

    // timer() pretends to be a slow request that emits once after 1.5 seconds.
    timer(1500)
      .pipe(
        map(() => randomPlanet()),
        finalize(() => this.scanning.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((planet) => {
        this.galaxy.addPlanet(planet);
        this.discoveries.update((found) => [planet, ...found]);
      });
  }
}
```

`features/discovery/discovery.html`

```html
<h2>Space discovery 🚀</h2>

<section class="panel scanner">
  <div class="radar" [class.scanning]="scanning()">📡</div>
  <p>
    @if (scanning()) {
      Scanning the galaxy...
    } @else {
      Send out a probe and see what it finds.
    }
  </p>
  <button (click)="scan()" [disabled]="scanning()">
    @if (scanning()) {
      Scanning...
    } @else {
      🚀 Discover a new planet
    }
  </button>
</section>

@if (discoveries().length > 0) {
  <h3 style="margin-top: 24px">Your discoveries this session</h3>
  <ul class="planet-list">
    @for (planet of discoveries(); track $index) {
      <li>
        <span>{{ emoji[planet.type] }} {{ planet.name }}</span>
        <span class="muted">
          {{ planet.type }} · {{ planet.resources }} resources
          @if (planet.hasLife) {
            · 👽 life!
          }
        </span>
      </li>
    }
  </ul>
}
```

## Level 2 - Try it yourself

Make the scan take 3 seconds.

## Level 3 - Challenge

Replace `timer` by a real HTTP call - see `exercises/extra`.

## Common mistakes

- No unsubscribe (use `takeUntilDestroyed`).
- Starting a second scan while one is running.

## Stuck?

```bash
./scripts/use-solution.sh 21
```

Reference solution: `solutions/21 - rxjs discovery/`. Slides: `slides/21 - rxjs discovery.pptx`.
