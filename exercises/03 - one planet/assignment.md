# Mission 3: Name the first world

**Repair:** One planet

## Captain's briefing

The display cannot yet show a planet from the logbook.

**Mission metaphor:** Class → interpolation → screen

**Concept:** Interpolation `{{ }}` · **Time:** 10 min

**Goal:** Show data from the class in the template.

## Why

The class holds data, the template shows it. Interpolation connects the two: change the class, change the screen.

## Level 1 - Follow along

1. Add `planetName = 'Mars'` to the `App` class.
2. Show it in the template: `<h2>{{ planetName }}</h2>`.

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
}
```

`app.html`

```html
<header class="app-header">
  <h1>🌌 {{ title }}</h1>
</header>

<main>
  <p class="muted">Welcome, Commander! Your first discovery:</p>
  <h2>🪐 {{ planetName }}</h2>
</main>
```

## Level 2 - Try it yourself

Add a second property `planetType` and show it next to the name.

## Level 3 - Challenge

Show a calculation in the template, for example `{{ 2 * 3 }}` or `{{ planetName.toUpperCase() }}`.

## Common mistakes

- Typing `{planetName}` with one brace.
- Property name typo - the template is checked at build time.

## Mission result

Mars appears on the console.

## Predict and verify

What happens if the class name changes?

<details><summary>Reveal after you try it</summary>

The interpolated text follows the property.

</details>

## Stuck?

```bash
./scripts/use-solution.sh 03
```

Reference solution: `solutions/03 - one planet/`. Slides: `slides/03 - one planet.pptx`.
