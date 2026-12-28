# Mission 9: Clear a false reading

**Repair:** Remove a planet

## Captain's briefing

A removed planet remains in the chart.

**Mission metaphor:** Remove click → filter → new list

**Concept:** Event with argument, immutable update · **Time:** 15 min

**Goal:** Remove a planet with a button.

## Why

Never mutate in place - create a new array with `filter`. That habit makes the later Signals step trivial.

## Level 1 - Follow along

1. Add `removePlanet(id: number)` using `this.planets = this.planets.filter(...)`.
2. Add a Remove button in the loop: `(click)="removePlanet(planet.id)"`.

Code (added or changed lines are what matters):

`app.ts`

```ts
import { Component } from '@angular/core';
import { PLANET_EMOJI, Planet } from './core/models/planet.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected title = 'Galaxy Builder';
  protected emoji = PLANET_EMOJI;

  protected planets: Planet[] = [
    { id: 1, name: 'Earth', type: 'Terrestrial', climate: 'Temperate', resources: 100, hasLife: true },
    { id: 2, name: 'Mars', type: 'Desert', climate: 'Dry', resources: 50, hasLife: false },
    { id: 3, name: 'Neptune', type: 'Ice', climate: 'Frozen', resources: 75, hasLife: false },
    { id: 4, name: 'Jupiter', type: 'Gas Giant', climate: 'Stormy', resources: 90, hasLife: false },
  ];

  protected removePlanet(id: number): void {
    this.planets = this.planets.filter((planet) => planet.id !== id);
  }
}
```

`app.html`

```html
<header class="app-header">
  <h1>🌌 {{ title }}</h1>
</header>

<main>
  <h2>Discovered planets: {{ planets.length }}</h2>

  <div class="planet-grid">
    @for (planet of planets; track planet.id) {
      <article class="planet-card" [class.life]="planet.hasLife">
        <div class="emoji">{{ emoji[planet.type] }}</div>
        <h3>{{ planet.name }}</h3>
        <p>Type: {{ planet.type }}</p>
        <p>Climate: {{ planet.climate }}</p>
        <p>Resources: {{ planet.resources }}</p>
        <p>Life: {{ planet.hasLife ? 'Yes! 👽' : 'None detected' }}</p>
        <div class="actions">
          <button class="danger" (click)="removePlanet(planet.id)">Remove</button>
        </div>
      </article>
    } @empty {
      <p class="muted">No planets discovered yet!</p>
    }
  </div>
</main>
```

## Level 2 - Try it yourself

Add a counter text 'Planets: N' above the list.

## Level 3 - Challenge

Ask `confirm()` before removing.

## Common mistakes

- Using `splice` and wondering why it is hard to follow.
- Passing the whole planet instead of the id.

## Mission result

The chart responds to removal.

## Predict and verify

Which planet disappears when its id is passed?

<details><summary>Reveal after you try it</summary>

The matching planet is excluded from the new array.

</details>

## Stuck?

```bash
./scripts/use-solution.sh 09
```

Reference solution: `solutions/09 - removing planets/`. Slides: `slides/09 - removing planets.pptx`.
