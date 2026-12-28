# Mission 2: Identify your ship

**Repair:** Hello Galaxy

## Captain's briefing

The console still shows a generic greeting.

**Mission metaphor:** Template → header → identity

**Concept:** Component, template · **Time:** 10 min

**Goal:** Turn the page into a Galaxy Builder header.

## Why

A template is just HTML. Angular only adds the parts between `{{ }}` and a few attributes. Start with what you already know.

## Level 1 - Follow along

1. Replace the `<h1>` by a `<header>` with a title and a muted subtitle.
2. Use plain HTML only - no Angular features yet.

Code (added or changed lines are what matters):

`app.html`

```html
<header class="app-header">
  <h1>🌌 {{ title }}</h1>
</header>

<main>
  <p class="muted">Welcome, Commander! Your universe is still empty. Let's change that.</p>
</main>
```

## Level 2 - Try it yourself

Add a second line of text below the header that tells visitors what the app is for.

## Level 3 - Challenge

Add an emoji to the title and a footer with the current year (hard-coded).

## Common mistakes

- Closing tags forgotten.
- Looking for `index.html` - the app lives in `app.html`.

## Mission result

Your station has a Galaxy Builder header.

## Predict and verify

Will changing the header require a TypeScript method?

<details><summary>Reveal after you try it</summary>

No. Plain HTML can show a static header.

</details>

## Stuck?

```bash
./scripts/use-solution.sh 02
```

Reference solution: `solutions/02 - hello galaxy/`. Slides: `slides/02 - hello galaxy.pptx`.
