# Mission 7: Reuse the mission panels

**Repair:** Reusable mission panels with ng-content

## Captain's briefing

The detail panel and scanner duplicate their surrounding layout.

**Mission metaphor:** Parent content → slots → panel

**Concept:** Named and default projection slots · **Time:** 20 min

**Goal:** Reuse one panel layout in planet details and the scanner.

## Why

An input passes data. ng-content passes markup. The wrapper owns layout; the parent still owns expressions and button events in the projected content.

## Level 1 - Follow along

1. Create MissionPanel with heading, body and actions slots.
2. Use ng-content select="h2", default ng-content, and select="[panelActions]".
3. Wrap the existing details and discovery markup in app-mission-panel.
4. Keep the scanner button's click handler in Discovery.
5. Test slot placement and a projected click using a host component.

Code (added or changed lines are what matters):

`shared/mission-panel/mission-panel.ts`

```ts
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-mission-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './mission-panel.html',
})
export class MissionPanel {}
```

`shared/mission-panel/mission-panel.html`

```html
<section class="panel">
  <header><ng-content select="h2" /></header>
  <div><ng-content /></div>
  <footer><ng-content select="[panelActions]" /></footer>
</section>
```

`features/discovery/discovery.html`

```html
<app-mission-panel class="scanner">
  <h2>Space discovery 🚀</h2>
  <div class="radar" [class.scanning]="scanning()">📡</div>
  <p>
    @if (scanning()) {
      Scanning the galaxy...
    } @else {
      Send out a probe and see what it finds.
    }
  </p>
  <button panelActions (click)="scan()" [disabled]="scanning()">
    @if (scanning()) {
      Scanning...
    } @else {
      🚀 Discover a new planet
    }
  </button>
</app-mission-panel>

@if (discoveries().length > 0) {
  <h3 style="margin-top: 24px">Your discoveries this session</h3>
  <ul class="planet-list">
    @for (planet of discoveries(); track $index) {
      <li>
        <span>{{ emoji[planet.type] }} {{ planet.name }}</span>
        <span class="muted">
          {{ planet.type }} · {{ planet.resources }} resources
          @if (planet.hasLife) {
            · 👽 life!
          }
        </span>
      </li>
    }
  </ul>
}
```

`features/planets/planet-detail/planet-detail.html`

```html
<app-mission-panel>
  <h2>{{ emoji[planet().type] }} {{ planet().name }}</h2>
  <div>Id: {{ planet().id }}</div>
  <div>Type: {{ planet().type }}</div>
  <div>Climate: {{ planet().climate }}</div>
  <div>Resources: {{ planet().resources }}</div>

  @switch (planet().type) {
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
  <p panelActions class="muted">Mission briefing: choose a world for your next colony.</p>
</app-mission-panel>
```

## Level 2 - Try it yourself

Add another paragraph to the default body slot.

## Level 3 - Challenge

Add an optional status slot and reuse it on both pages.

## Common mistakes

- Import the standalone wrapper in each consuming component.
- The projection selector must match the projected element.

## Mission result

Two consoles share a panel layout.

## Predict and verify

Who handles a click on a projected button?

<details><summary>Reveal after you try it</summary>

The parent that supplied the button still owns its event handler.

</details>

## Stuck?

```bash
./scripts/use-solution.sh --advanced 07
```

Reference solution: `solutions-advanced/07 - content projection/`. Slides: `slides-advanced/07 - content projection.pptx`.
