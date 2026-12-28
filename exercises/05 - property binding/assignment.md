# Mission 5: Turn on life detection

**Repair:** Property & class binding

## Captain's briefing

The scanner cannot highlight a living world.

**Mission metaphor:** Data → property binding → indicator

**Concept:** `[property]`, `[class.x]` · **Time:** 15 min

**Goal:** Make the card look different when a planet has life.

## Why

`{{ }}` only puts text into HTML. Square brackets bind a *property or class* to an expression, so the DOM follows your data.

## Level 1 - Follow along

1. Add `hasLife = true`.
2. Add `[class.life]="hasLife"` on the article.
3. Add `[title]="..."` with a ternary: life or no life.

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
</main>
```

## Level 2 - Try it yourself

Set `hasLife = false` and look at the difference.

## Level 3 - Challenge

Show a `👽 life!` badge only when `hasLife` is true - using a ternary in `{{ }}`.

## Common mistakes

- Writing `class.life="hasLife"` without brackets.
- Using quotes around the expression twice.

## Mission result

The card responds to the life value.

## Predict and verify

What changes when hasLife becomes false?

<details><summary>Reveal after you try it</summary>

The life class is removed and the card's styling changes.

</details>

## Stuck?

```bash
./scripts/use-solution.sh 05
```

Reference solution: `solutions/05 - property binding/`. Slides: `slides/05 - property binding.pptx`.
