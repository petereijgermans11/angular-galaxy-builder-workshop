# Mission 21: Launch the space probe

**Repair:** RxJS - Space discovery

## Captain's briefing

A discovery takes time and needs a progress indicator.

**Mission metaphor:** Timer → RxJS → signal state

**Concept:** Observables, `timer`, `pipe`, `takeUntilDestroyed` · **Time:** 25 min

**Goal:** Discover planets with an asynchronous stream.

## Why

Signals expose current state to the UI. RxJS Observables compose asynchronous values over time, including cancellation and errors. The two work together.

## When signals and when RxJS?

**Signal: current state.** Use `signal()` for a value the UI needs now, such as `scanning()` or `discoveries()`. Use `computed()` for derived state. A signal always has a current value and Angular tracks template reads.

**RxJS Observable: values over time.** Use it when you need to compose asynchronous work or events: HTTP requests, timers, websockets, cancellation, debouncing or retries. An Observable may emit zero, one or many values and can complete or error. `HttpClient` Observables are cold: the request starts on subscription; not every Observable is cold.

**Together, not either/or.** Here `timer(1500)` emits once, `map` creates a planet, and `subscribe` updates the `Galaxy` and `discoveries` signals. `finalize` clears the spinner on completion, error or unsubscribe; `takeUntilDestroyed(this.destroyRef)` also cleans up on navigation. The timer completes by itself, but lifecycle cleanup handles leaving early.

For interop, `toSignal()` subscribes to an Observable and exposes its latest value as a signal; choose an initial value or handle `undefined`. It cleans up with its injection context by default. `toObservable()` exposes a signal to RxJS; its effect-based emissions reflect stabilized signal state, not necessarily every intermediate write. These helpers need an injection context unless an injector is supplied.

Further reading: [RxJS interoperability](https://angular.dev/ecosystem/rxjs-interop) · [RxJS Observables](https://rxjs.dev/guide/observable)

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

## Check your understanding

- Start a scan: the spinner shows immediately and the planet appears after 1.5 seconds.
- Navigate away during a scan: the subscription is cleaned up and no planet is added later.
- Identify one current value and one asynchronous operation in `Discovery`.

## Level 2 - Try it yourself

Make the scan take 3 seconds.

## Level 3 - Challenge

Replace `timer` by a real HTTP call - see `exercises/extra`.

## Common mistakes

- No unsubscribe (use `takeUntilDestroyed`).
- Starting a second scan while one is running.

## Mission result

The scanner animates and finds a world.

## Predict and verify

When will the discovered planet appear?

<details><summary>Reveal after you try it</summary>

After the timer emits, the subscription updates the galaxy.

</details>

**Mission reward:** [Launch the deep-space radar](../extra/probe-reward.md) (optional, about 5 minutes).

## Stuck?

```bash
./scripts/use-solution.sh 21
```

Reference solution: `solutions/21 - rxjs discovery/`. Slides: `slides/21 - rxjs discovery.pptx`.
