# Mission 10: Inspect a world

**Repair:** Planet details

## Captain's briefing

The crew cannot inspect a selected planet.

**Mission metaphor:** Selection → @if → detail

**Concept:** `@if`, `@switch` · **Time:** 15 min

**Goal:** Select a planet and show its details.

## Why

Templates need conditions. `@if` shows or hides blocks, `@switch` picks one of many.

## Why use an @if alias?

Before selection, `selectedPlanet` can be `undefined`. The detail template must only read a planet when one is available. `@if (selectedPlanet; as planet)` both controls rendering and assigns the selected value to a local alias.

Inside the block, Angular's template checker knows that `planet` is present. Use `planet.name` there instead of forcing a non-null assertion. In the next step the state becomes a signal, so the condition reads `@if (selectedPlanet(); as planet)`.

Further reading: [Control flow](https://angular.dev/guide/templates/control-flow)

## Level 1 - Follow along

1. Add `selectedPlanet?: Planet` and `selectPlanet()`.
2. Show a detail panel with `@if (selectedPlanet) { ... }`.
3. Add a `@switch (selectedPlanet.type)` for a type-specific fun fact.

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
  protected selectedPlanet: Planet | undefined;

  protected planets: Planet[] = [
    { id: 1, name: 'Earth', type: 'Terrestrial', climate: 'Temperate', resources: 100, hasLife: true },
    { id: 2, name: 'Mars', type: 'Desert', climate: 'Dry', resources: 50, hasLife: false },
    { id: 3, name: 'Neptune', type: 'Ice', climate: 'Frozen', resources: 75, hasLife: false },
    { id: 4, name: 'Jupiter', type: 'Gas Giant', climate: 'Stormy', resources: 90, hasLife: false },
  ];

  protected removePlanet(id: number): void {
    this.planets = this.planets.filter((planet) => planet.id !== id);
    if (this.selectedPlanet?.id === id) {
      this.selectedPlanet = undefined;
    }
  }

  protected selectPlanet(planet: Planet): void {
    this.selectedPlanet = planet;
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
          <button class="secondary" (click)="selectPlanet(planet)">View</button>
          <button class="danger" (click)="removePlanet(planet.id)">Remove</button>
        </div>
      </article>
    } @empty {
      <p class="muted">No planets discovered yet!</p>
    }
  </div>

  @if (selectedPlanet; as planet) {
    <section class="panel" style="margin-top: 24px">
      <h2>{{ emoji[planet.type] }} {{ planet.name }}</h2>
      <div>Id: {{ planet.id }}</div>
      <div>Type: {{ planet.type }}</div>
      <div>Climate: {{ planet.climate }}</div>
      <div>Resources: {{ planet.resources }}</div>

      @switch (planet.type) {
        @case ('Terrestrial') {
          <p class="muted">A rocky world with a solid surface. Perfect for a colony.</p>
        }
        @case ('Gas Giant') {
          <p class="muted">No surface to land on. Bring a very strong spaceship.</p>
        }
        @case ('Ice') {
          <p class="muted">Frozen oceans hide valuable water reserves.</p>
        }
        @case ('Desert') {
          <p class="muted">Dry, dusty and sunny. Pack lots of water.</p>
        }
      }
    </section>
  }
</main>
```

## Check your understanding

- Explain why the alias is safe inside the `@if` block but not outside it.

## Level 2 - Try it yourself

Add a Close button that clears the selection.

## Level 3 - Challenge

Add a fun fact for every planet type.

## Common mistakes

- Reading `selectedPlanet.name` outside the `@if`.
- Forgetting `@default`.

## Mission result

A planet inspection panel opens.

## Predict and verify

What happens before a planet is selected?

<details><summary>Reveal after you try it</summary>

The detail panel is not rendered.

</details>

## Stuck?

```bash
./scripts/use-solution.sh 10
```

Reference solution: `solutions/10 - planet details/`. Slides: `slides/10 - planet details.pptx`.
