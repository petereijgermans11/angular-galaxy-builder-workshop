# Assignment 12: RxJS discovery

**Concept:** `timer`, `pipe`, `finalize`, `takeUntilDestroyed` · **Time:** 25 min

**Goal:** Scan the galaxy asynchronously.

## Why

Things over time are streams. `finalize` always runs and `takeUntilDestroyed` unsubscribes when you leave the page.

## Level 1 - Follow along

1. Generate `features/discovery`, route and nav link.
2. Add `scanning` and `discoveries` signals.
3. `timer(1500).pipe(map(...), finalize(...), takeUntilDestroyed(...))`.
4. Test with `vi.useFakeTimers()`.

Code (added or changed lines are what matters):

`features/discovery/discovery.ts`

```ts
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize, map, timer } from 'rxjs';
import { NewPlanet, PLANET_EMOJI, PLANET_TYPES } from '../../core/models/planet.model';
import { Galaxy } from '../../core/services/galaxy';

const NAMES = ['Kepler-22b', 'Pandora', 'Nexus', 'Zorion', 'Atlantis', 'Vulcan', 'Solaris', 'Hoth'];
const CLIMATES = ['Stormy', 'Frozen', 'Scorching', 'Temperate', 'Toxic', 'Windy'];

function randomItem<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function randomPlanet(): NewPlanet {
  return {
    name: randomItem(NAMES),
    type: randomItem(PLANET_TYPES),
    climate: randomItem(CLIMATES),
    resources: Math.floor(Math.random() * 100) + 1,
    hasLife: Math.random() < 0.2,
  };
}

@Component({
  selector: 'app-discovery',
  templateUrl: './discovery.html',
})
export class Discovery {
  private readonly galaxy = inject(Galaxy);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly emoji = PLANET_EMOJI;
  protected readonly scanning = signal(false);
  protected readonly discoveries = signal<NewPlanet[]>([]);

  protected scan(): void {
    if (this.scanning()) {
      return;
    }
    this.scanning.set(true);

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

Use `interval` + `take(3)` for a deep scan, or add a cancel button.

## Common mistakes

- No unsubscribe.
- Starting a second scan while one runs.

## Stuck?

```bash
./scripts/use-solution.sh --advanced 12
```

Reference solution: `solutions-advanced/12 - rxjs discovery/`. Slides: `slides-advanced/12 - rxjs discovery.pptx`.
