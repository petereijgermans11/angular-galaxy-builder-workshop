# Mission 4: Build the planet scanner

**Repair:** A planet card

## Captain's briefing

Planet readings are hard to read as loose text.

**Mission metaphor:** Readings → card → scanner display

**Concept:** HTML + CSS classes · **Time:** 15 min

**Goal:** Show one planet as a nice card.

## Why

Real apps are mostly structure and styling. We reuse the global classes from `styles.scss` so you can focus on Angular.

## Level 1 - Follow along

1. Add `planetType`, `climate` and `resources` to the class.
2. Wrap them in `<article class="planet-card">` and show each with `{{ }}`.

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
}
```

`app.html`

```html
<header class="app-header">
  <h1>🌌 {{ title }}</h1>
</header>

<main>
  <p class="muted">Welcome, Commander! Your first discovery:</p>
  <article class="planet-card">
    <div class="emoji">🪐</div>
    <h2>{{ planetName }}</h2>
    <p>Type: {{ planetType }}</p>
    <p>Climate: {{ climate }}</p>
    <p>Resources: {{ resources }}</p>
  </article>
</main>
```

## Level 2 - Try it yourself

Add a `moons` property and show it on the card.

## Level 3 - Challenge

Show `{{ resources * 1000 }} tons` as a derived value.

## Common mistakes

- Class name typo `planet-card`.
- Strings without quotes in the class.

## Mission result

Your first planet card appears.

## Predict and verify

Does a CSS class store the planet data?

<details><summary>Reveal after you try it</summary>

No. The class styles the HTML; the component holds data.

</details>

## Stuck?

```bash
./scripts/use-solution.sh 04
```

Reference solution: `solutions/04 - planet card/`. Slides: `slides/04 - planet card.pptx`.
