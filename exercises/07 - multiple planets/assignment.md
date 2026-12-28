# Mission 7: Display the star chart

**Repair:** Many planets

## Captain's briefing

One card cannot show the station's whole planet list.

**Mission metaphor:** Planet log → @for → cards

**Concept:** Arrays, `@for` · **Time:** 15 min

**Goal:** Show a list of planets instead of one.

## Why

Data is rarely single. `@for` repeats a block per item; `track` tells Angular how to recognise items so it can update the DOM cheaply.

## How does Angular track a list?

`@for` creates a view for each planet. `track planet.id` gives Angular a stable identity for each item, so it can associate existing views with planets after insertion, removal or reordering rather than treating every item as new.

Choose a unique, stable id; an array index can identify a different planet after the list changes. `@empty` renders only when the iterable has no items. Static values can be initialized directly as class properties; `ngOnInit` is a lifecycle hook, not a requirement for declaring an array.

Further reading: [Control flow](https://angular.dev/guide/templates/control-flow)

## Level 1 - Follow along

1. Replace the properties by a `planets` array of objects.
2. Loop: `@for (planet of planets; track planet.id) { ... }`.
3. Add an `@empty { ... }` block.

Code (added or changed lines are what matters):

`app.ts`

```ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected title = 'Galaxy Builder';

  protected planets = [
    { id: 1, name: 'Earth', type: 'Terrestrial', climate: 'Temperate', resources: 100, hasLife: true },
    { id: 2, name: 'Mars', type: 'Desert', climate: 'Dry', resources: 50, hasLife: false },
    { id: 3, name: 'Neptune', type: 'Ice', climate: 'Frozen', resources: 75, hasLife: false },
    { id: 4, name: 'Jupiter', type: 'Gas Giant', climate: 'Stormy', resources: 90, hasLife: false },
  ];
}
```

`app.html`

```html
<header class="app-header">
  <h1>🌌 {{ title }}</h1>
</header>

<main>
  <h2>Discovered planets</h2>

  <div class="planet-grid">
    @for (planet of planets; track planet.id) {
      <article class="planet-card" [class.life]="planet.hasLife">
        <div class="emoji">🪐</div>
        <h3>{{ planet.name }}</h3>
        <p>Type: {{ planet.type }}</p>
        <p>Climate: {{ planet.climate }}</p>
        <p>Resources: {{ planet.resources }}</p>
        <p>Life: {{ planet.hasLife ? 'Yes! 👽' : 'None detected' }}</p>
      </article>
    } @empty {
      <p class="muted">No planets discovered yet!</p>
    }
  </div>
</main>
```

## Check your understanding

- Explain why a stable planet id is better than an array position when removing items.

## Level 2 - Try it yourself

Add a fifth planet to the array.

## Level 3 - Challenge

Set the array to `[]` and style the `@empty` message.

## Common mistakes

- Forgetting `track`.
- Using the old `*ngFor` syntax.

## Mission result

A chart of planets appears.

## Predict and verify

What appears when the list is empty?

<details><summary>Reveal after you try it</summary>

The @empty block appears.

</details>

## Stuck?

```bash
./scripts/use-solution.sh 07
```

Reference solution: `solutions/07 - multiple planets/`. Slides: `slides/07 - multiple planets.pptx`.
