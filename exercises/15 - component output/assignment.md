# Mission 15: Connect the crew's controls

**Repair:** Component output

## Captain's briefing

A card cannot report a captain's action to its parent.

**Mission metaphor:** Card → output → parent

**Concept:** `output()` · **Time:** 15 min

**Goal:** Let the card talk back to the parent.

## Why

Data goes down with `input()`, events go up with `output()`. The card does not own the data, so it only *reports* what the user did.

## Parent and child: outputs

An output is a custom event from the child. In this solution, `PlanetCard` declares `selected = output<Planet>()` and `removed = output<Planet>()`. The card emits a planet; the parent receives it as `$event` and passes `$event.id` to `removePlanet`.

This keeps the card reusable: it reports what happened but does not modify the parent's array. The parent can also coordinate siblings, for example by selecting a planet and passing it to a detail component.

Further reading: [Component outputs](https://angular.dev/guide/components/outputs)

## Level 1 - Follow along

1. Add `selected = output<Planet>()` and `removed = output<Planet>()`.
2. Buttons in the card call `.emit(...)`.
3. Parent: `(selected)="selectPlanet($event)"` and `(removed)="removePlanet($event.id)"`.

Code (added or changed lines are what matters):

`features/planets/planet-card/planet-card.ts`

```ts
import { Component, input, output } from '@angular/core';
import { PLANET_EMOJI, Planet } from '../../../core/models/planet.model';

@Component({
  selector: 'app-planet-card',
  templateUrl: './planet-card.html',
})
export class PlanetCard {
  readonly planet = input.required<Planet>();
  readonly selected = output<Planet>();
  readonly removed = output<Planet>();
  protected emoji = PLANET_EMOJI;
}
```

`features/planets/planet-card/planet-card.html`

```html
<article class="planet-card" [class.life]="planet().hasLife">
  <div class="emoji">{{ emoji[planet().type] }}</div>
  <h3>{{ planet().name }}</h3>
  <p>Type: {{ planet().type }}</p>
  <p>Climate: {{ planet().climate }}</p>
  <p>Resources: {{ planet().resources }}</p>
  <p>Life: {{ planet().hasLife ? 'Yes! 👽' : 'None detected' }}</p>
  <div class="actions">
    <button class="secondary" (click)="selected.emit(planet())">View</button>
    <button class="danger" (click)="removed.emit(planet())">Remove</button>
  </div>
</article>
```

`app.html`

```html
<header class="app-header">
  <h1>🌌 {{ title }}</h1>
</header>

<main>
  <section class="stats">
    <article class="stat-card">
      <div class="value">{{ planetCount() }}</div>
      <div class="label">Discovered planets</div>
    </article>
    <article class="stat-card">
      <div class="value">{{ totalResources() }}</div>
      <div class="label">Total resources</div>
    </article>
    <article class="stat-card">
      <div class="value">{{ livingWorlds() }}</div>
      <div class="label">Worlds with life 👽</div>
    </article>
  </section>

  <h2>Your planets</h2>

  <div class="toolbar">
    <input placeholder="Search planets..." (input)="onSearch($event)" />
    <select (change)="onTypeChange($event)">
      <option value="All">All types</option>
      @for (type of planetTypes; track type) {
        <option [value]="type">{{ emoji[type] }} {{ type }}</option>
      }
    </select>
    <button (click)="discoverLater()">🚀 Discover a planet (takes 1.5s)</button>
  </div>
  <p class="muted">Showing {{ filteredPlanets().length }} of {{ planetCount() }} planets</p>

  <div class="planet-grid">
    @for (planet of filteredPlanets(); track planet.id) {
      <app-planet-card
        [planet]="planet"
        (selected)="selectPlanet($event)"
        (removed)="removePlanet($event.id)"
      />
    } @empty {
      <p class="muted">No planets match your search.</p>
    }
  </div>

  @if (selectedPlanet(); as planet) {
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

- Trace a Remove click from the card output to the parent method.

## Level 2 - Try it yourself

Emit when the card title is clicked.

## Level 3 - Challenge

Add a 'Favorite' output and keep a favourites count in the parent.

## Common mistakes

- Calling `removed.emit` without a value.
- Forgetting `$event`.

## Mission result

Card buttons report selection and removal.

## Predict and verify

What does $event contain when Remove is clicked?

<details><summary>Reveal after you try it</summary>

The card emits the Planet; the parent uses its id.

</details>

## Stuck?

```bash
./scripts/use-solution.sh 15
```

Reference solution: `solutions/15 - component output/`. Slides: `slides/15 - component output.pptx`.
