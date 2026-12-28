# Mission 1: Wake the station

**Repair:** Start the project

## Captain's briefing

The captain's console is offline.

**Mission metaphor:** Starter → CLI → live console

**Concept:** Angular CLI, project structure · **Time:** 15 min

**Goal:** Run the starter app and see Angular in your browser.

## Why

Before you write code you need a feedback loop: save a file, see the result. The CLI gives you that out of the box.

## Level 1 - Follow along

1. Run `npm install` and `npm start`, open http://localhost:4200.
2. Open `src/app/app.ts`: a component is a class with a decorator.
3. Open `src/app/app.html`: this is the template that is shown.
4. Change the text in `<h1>` and watch the browser reload.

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
}
```

`app.html`

```html
<h1>Hello Angular 👋</h1>
```

## Level 2 - Try it yourself

Change `title` in `app.ts` to your own name and show it in the template with `{{ title }}`.

## Level 3 - Challenge

Open `src/styles.scss` and change the accent color variable. What changes?

## Common mistakes

- Forgetting `npm install`.
- Editing files in `dist/` instead of `src/`.

## Mission result

The console lights up in your browser.

## Predict and verify

What happens when you save the template?

<details><summary>Reveal after you try it</summary>

The development server rebuilds and the browser updates.

</details>

## Stuck?

```bash
./scripts/use-solution.sh 01
```

Reference solution: `solutions/01 - starting the project/`. Slides: `slides/01 - starting the project.pptx`.
