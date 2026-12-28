# Mission 6: Activate the discovery button

**Repair:** Handle a click

## Captain's briefing

The captain cannot change the displayed world.

**Mission metaphor:** Click → method → new reading

**Concept:** Event binding `(click)` · **Time:** 15 min

**Goal:** Change the planet when the user clicks a button.

## Why

Apps react to users. `(event)="method()"` calls a method on your class. Plain properties are enough for now.

## Level 1 - Follow along

1. Add a method `changePlanet()` that sets `planetName = 'Saturn'`.
2. Add `<button (click)="changePlanet()">Discover another planet</button>`.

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
  protected planetName = 'Mars';
  protected planetType = 'Desert';
  protected climate = 'Dry';
  protected resources = 50;
  protected hasLife = false;

  protected changePlanet(): void {
    this.planetName = 'Jupiter';
    this.planetType = 'Gas Giant';
    this.climate = 'Stormy';
    this.resources = 90;
    this.hasLife = true;
  }
}
```

`app.html`

```html
<header class="app-header">
  <h1>🌌 {{ title }}</h1>
</header>

<main>
  <p class="muted">Welcome, Commander! Your first discovery:</p>
  <article class="planet-card" [class.life]="hasLife" [title]="'Planet ' + planetName">
    <div class="emoji">🪐</div>
    <h2>{{ planetName }}</h2>
    <p>Type: {{ planetType }}</p>
    <p>Climate: {{ climate }}</p>
    <p>Resources: {{ resources }}</p>
    <p>Life: {{ hasLife ? 'Yes! 👽' : 'None detected' }}</p>
  </article>

  <button (click)="changePlanet()">🚀 Discover another planet</button>
</main>
```

## Level 2 - Try it yourself

Make the button cycle through three planets.

## Level 3 - Challenge

Add a second button that resets to Mars.

## Common mistakes

- Calling `changePlanet` without parentheses.
- Using `onclick` instead of `(click)`.

## Mission result

One click reveals another planet.

**Wow moment:** Click the discovery button and watch the planet change.

## Predict and verify

Does the method run before a click?

<details><summary>Reveal after you try it</summary>

No. The event binding invokes it when the button is clicked.

</details>

## Stuck?

```bash
./scripts/use-solution.sh 06
```

Reference solution: `solutions/06 - a click/`. Slides: `slides/06 - a click.pptx`.
