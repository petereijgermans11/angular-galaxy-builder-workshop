# Mission 6: Refresh the bridge displays

**Repair:** Understand OnPush and immutable inputs

## Captain's briefing

Mutating a shared object is an unreliable update notification.

**Mission metaphor:** New reference → input → view

**Concept:** ChangeDetectionStrategy.OnPush · **Time:** 15 min

**Goal:** Make the change-detection contract explicit and test a new input reference.

## Why

Angular 22 enables OnPush by default. This step makes the strategy explicit, not a new speed optimization. New input references, template events and read signals can schedule updates; in-place mutation is not a reliable notification.

## Level 1 - Follow along

1. Declare ChangeDetectionStrategy.OnPush on Card, Detail and Dashboard.
2. Keep signal updates immutable: return a new array/object.
3. Use setInput with { ...planet, name: 'New Hoth' } in the card test.
4. Explain the difference between changing an object and replacing its reference.

Code (added or changed lines are what matters):

`features/planets/planet-card/planet-card.ts`

```ts
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PLANET_EMOJI, Planet } from '../../../core/models/planet.model';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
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

`features/planets/planet-card/planet-card.spec.ts`

```ts
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Planet } from '../../../core/models/planet.model';
import { PlanetCard } from './planet-card';

describe('PlanetCard', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter([])] }));

  it('should show the planet it receives', async () => {
    const planet: Planet = { id: 1, name: 'Hoth', type: 'Ice', climate: 'Frozen', resources: 10, hasLife: false };
    const fixture = TestBed.createComponent(PlanetCard);
    fixture.componentRef.setInput('planet', planet);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Hoth');
  });

  it('should emit when the buttons are clicked', async () => {
    const planet: Planet = { id: 1, name: 'Hoth', type: 'Ice', climate: 'Frozen', resources: 10, hasLife: false };
    const fixture = TestBed.createComponent(PlanetCard);
    fixture.componentRef.setInput('planet', planet);
    await fixture.whenStable();
    const selected: Planet[] = [];
    const removed: Planet[] = [];
    fixture.componentInstance.selected.subscribe((p) => selected.push(p));
    fixture.componentInstance.removed.subscribe((p) => removed.push(p));

    const element = fixture.nativeElement as HTMLElement;
    element.querySelector<HTMLButtonElement>('button.secondary')?.click();
    element.querySelector<HTMLButtonElement>('button.danger')?.click();
    expect(selected).toEqual([planet]);
    expect(removed).toEqual([planet]);
  });

  it('updates an OnPush card when it receives a new planet object', async () => {
    const planet: Planet = { id: 1, name: 'Hoth', type: 'Ice', climate: 'Frozen', resources: 10, hasLife: false };
    const fixture = TestBed.createComponent(PlanetCard);
    fixture.componentRef.setInput('planet', planet);
    await fixture.whenStable();
    fixture.componentRef.setInput('planet', { ...planet, name: 'New Hoth' });
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('h3').textContent).toContain('New Hoth');
  });
});
```

## Level 2 - Try it yourself

Change the resources using a new planet object and check the rendered value.

## Level 3 - Challenge

Compare with ChangeDetectionStrategy.Eager and describe when checks run.

## Common mistakes

- OnPush is already the Angular 22 default; do not promise an extra speedup here.
- Do not mutate an input object owned by the parent.

## Mission result

A new input reference updates the card.

## Predict and verify

Is explicit OnPush a new optimization in Angular 22?

<details><summary>Reveal after you try it</summary>

No. OnPush is already the default; this step explains its update contract.

</details>

## Stuck?

```bash
./scripts/use-solution.sh --advanced 06
```

Reference solution: `solutions-advanced/06 - onpush and immutable inputs/`. Slides: `slides-advanced/06 - onpush and immutable inputs.pptx`.
