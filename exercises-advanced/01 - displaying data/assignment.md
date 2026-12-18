# Assignment 1: Displaying data

**Concept:** `signal()`, `@for`, `@empty` · **Time:** 15 min

**Goal:** Show the first planets in a list.

## Why

This track starts signals-first: state lives in a signal and the template reads it with `()`. `@for` needs a `track` so Angular can reuse DOM elements.

## Level 1 - Follow along

1. In `app.ts` add `planets = signal<any[]>([])` (typed in the next step).
2. Fill it with 4 planets in `ngOnInit()`.
3. In `app.html` loop with `@for (planet of planets(); track planet.id)` and add `@empty`.

Code (added or changed lines are what matters):

`app.ts`

```ts
import { Component, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App implements OnInit {
  protected readonly title = signal('Galaxy Builder');
  protected readonly planets = signal<any[]>([]);

  ngOnInit(): void {
    this.planets.set([
      { id: 1, name: 'Earth', type: 'Terrestrial', climate: 'Temperate', resources: 100 },
      { id: 2, name: 'Mars', type: 'Desert', climate: 'Dry', resources: 50 },
      { id: 3, name: 'Neptune', type: 'Ice', climate: 'Frozen', resources: 75 },
      { id: 4, name: 'Jupiter', type: 'Gas Giant', climate: 'Stormy', resources: 90 },
    ]);
  }
}
```

`app.html`

```html
<header class="app-header">
  <h1>🌌 {{ title() }}</h1>
</header>

<main>
  <h2>Discovered planets</h2>
  <ul class="planet-list">
    @for (planet of planets(); track planet.id) {
      <li>
        <span>🪐 {{ planet.name }}</span>
        <span class="muted">{{ planet.resources }} resources</span>
      </li>
    } @empty {
      <li class="muted">No planets discovered yet!</li>
    }
  </ul>
</main>
```

## Level 2 - Try it yourself

Call `planets.set([])` and look at the `@empty` block.

## Level 3 - Challenge

Show the number of planets in the header.

## Common mistakes

- Forgetting `()` when reading a signal.
- Forgetting `track`.

## Stuck?

```bash
./scripts/use-solution.sh --advanced 01
```

Reference solution: `solutions-advanced/01 - displaying data/`. Slides: `slides-advanced/01 - displaying data.pptx`.
