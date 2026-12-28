# Mission 8: Decode resource readings

**Repair:** A custom resource-level pipe

## Captain's briefing

Raw resource numbers do not convey their level at a glance.

**Mission metaphor:** Number → pipe → label

**Concept:** PipeTransform, pure pipes, boundary tests · **Time:** 15 min

**Goal:** Show Poor, Rich or Legendary resource labels on cards and details.

## Why

A pipe reuses display transformations without changing stored data. Pipes are pure by default and re-evaluate when their input value/reference changes.

## Level 1 - Follow along

1. Create ResourceLevelPipe: below 50 Poor, below 80 Rich, otherwise Legendary.
2. Import it in PlanetCard and PlanetDetail.
3. Render planet().resources | resourceLevel as a badge.
4. Test exactly 49/50 and 79/80, plus the endpoints.

Code (added or changed lines are what matters):

`shared/resource-level.pipe.ts`

```ts
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'resourceLevel' })
export class ResourceLevelPipe implements PipeTransform {
  transform(resources: number): 'Poor' | 'Rich' | 'Legendary' {
    if (resources < 50) return 'Poor';
    if (resources < 80) return 'Rich';
    return 'Legendary';
  }
}
```

`shared/resource-level.pipe.spec.ts`

```ts
import { ResourceLevelPipe } from './resource-level.pipe';

describe('ResourceLevelPipe', () => {
  it.each([
    [0, 'Poor'], [49, 'Poor'], [50, 'Rich'],
    [79, 'Rich'], [80, 'Legendary'], [100, 'Legendary'],
  ])('maps %i resources to %s', (resources, expected) => {
    expect(new ResourceLevelPipe().transform(Number(resources))).toBe(expected);
  });
});
```

`features/planets/planet-card/planet-card.html`

```html
<article class="planet-card" [class.life]="planet().hasLife">
  <div class="emoji">{{ emoji[planet().type] }}</div>
  <h3>{{ planet().name }}</h3>
  <p>Type: {{ planet().type }}</p>
  <p>Climate: {{ planet().climate }}</p>
  <p>Resources: {{ planet().resources }}</p>
  <p class="badge">{{ planet().resources | resourceLevel }}</p>
  <p>Life: {{ planet().hasLife ? 'Yes! 👽' : 'None detected' }}</p>
  <div class="actions">
    <button class="secondary" (click)="selected.emit(planet())">View</button>
    <a class="btn secondary" [routerLink]="['/planets', planet().id]">Page</a>
    <button class="danger" (click)="removed.emit(planet())">Remove</button>
  </div>
</article>
```

`features/planets/planet-detail/planet-detail.html`

```html
<app-mission-panel>
  <h2>{{ emoji[planet().type] }} {{ planet().name }}</h2>
  <div>Id: {{ planet().id }}</div>
  <div>Type: {{ planet().type }}</div>
  <div>Climate: {{ planet().climate }}</div>
  <div>Resources: {{ planet().resources }}</div>
  <p class="badge">{{ planet().resources | resourceLevel }}</p>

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

Create a planet with 80 resources and check its Legendary badge.

## Level 3 - Challenge

Add a separate directive for a resource badge's color.

## Common mistakes

- Forgetting the pipe in the component's imports.
- Do not put state changes or HTTP calls in a pipe.

## Mission result

Cards show readable resource badges.

## Predict and verify

Which label does 80 receive?

<details><summary>Reveal after you try it</summary>

Legendary: values 80 and above use that label.

</details>

## Stuck?

```bash
./scripts/use-solution.sh --advanced 08
```

Reference solution: `solutions-advanced/08 - custom resource pipe/`. Slides: `slides-advanced/08 - custom resource pipe.pptx`.
