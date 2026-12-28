# Mission 3: Save power: scan when needed

**Repair:** Load details only when needed

## Captain's briefing

Planet details load even before the crew needs them.

**Mission metaphor:** Placeholder → viewport → details

**Concept:** @defer, @placeholder, @loading, @error · **Time:** 15 min

**Goal:** Load the inline detail component when its placeholder enters the viewport.

## Why

A lazy route defers a page; @defer defers a part of that page. Keep the dependency standalone and referenced only inside the defer block in this file.

## Level 1 - Follow along

1. Wrap the inline PlanetDetail in @defer (on viewport).
2. Use one placeholder element so Angular can observe its viewport position.
3. Add loading and error messages.
4. Use manual defer rendering in the test: placeholder first, Complete next.

Code (added or changed lines are what matters):

`features/planets/planets.html`

```html
<h2>Your planets</h2>

<div class="toolbar">
  <input placeholder="Search planets..." (input)="onSearch($event)" />
  <select (change)="onTypeChange($event)">
    <option value="All">All types</option>
    @for (type of planetTypes; track type) {
      <option [value]="type">{{ emoji[type] }} {{ type }}</option>
    }
  </select>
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
  <div style="margin-top: 24px">
    @defer (on viewport) {
      <app-planet-detail [planet]="planet" />
    } @placeholder {
      <p class="panel">Scroll here to load the planet details.</p>
    } @loading {
      <p class="muted">Loading details...</p>
    } @error {
      <p class="error">Could not load the details. Reload the page to try again.</p>
    }
  </div>
}
```

`features/planets/planets.spec.ts`

```ts
import { DeferBlockBehavior, DeferBlockState, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Planets } from './planets';

describe('Planets', () => {
  beforeEach(() => localStorage.removeItem('galaxy-builder-v1'));
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter([])] }));

  it('should render a card for every planet', async () => {
    const fixture = TestBed.createComponent(Planets);
    await fixture.whenStable();
    const cards = (fixture.nativeElement as HTMLElement).querySelectorAll('.planet-card');
    expect(cards.length).toBe(4);
  });

  it('should remove a planet when Remove is clicked', async () => {
    const fixture = TestBed.createComponent(Planets);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    element.querySelector<HTMLButtonElement>('.actions button.danger')?.click();
    await fixture.whenStable();
    expect(element.querySelectorAll('.planet-card').length).toBe(3);
  });

  it('should filter planets by search term and type', async () => {
    const fixture = TestBed.createComponent(Planets);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    const cards = () => element.querySelectorAll('.planet-card').length;

    const search = element.querySelector<HTMLInputElement>('.toolbar input')!;
    search.value = 'mar';
    search.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(cards()).toBe(1);

    search.value = '';
    search.dispatchEvent(new Event('input'));
    const select = element.querySelector<HTMLSelectElement>('.toolbar select')!;
    select.value = 'Ice';
    select.dispatchEvent(new Event('change'));
    await fixture.whenStable();
    expect(cards()).toBe(1);
  });

  it('should show details of the selected planet', async () => {
    TestBed.configureTestingModule({ deferBlockBehavior: DeferBlockBehavior.Manual });
    const fixture = TestBed.createComponent(Planets);
    await fixture.whenStable();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('app-planet-detail')).toBeNull();
    element.querySelector<HTMLButtonElement>('.actions button.secondary')?.click();
    await fixture.whenStable();
    expect(element.textContent).toContain('Scroll here');
    expect(element.querySelector('app-planet-detail')).toBeNull();
    const [block] = await fixture.getDeferBlocks();
    await block.render(DeferBlockState.Complete);
    expect(element.querySelector('app-planet-detail')?.textContent).toContain('Earth');
  });

});
```

## Level 2 - Try it yourself

Change the trigger to interaction and compare the behavior.

## Level 3 - Challenge

Prefetch on idle while still rendering on viewport.

## Common mistakes

- Using the same component eagerly elsewhere in this file prevents deferral.
- A placeholder must remain useful and occupy space.

## Mission result

The detail panel loads on demand.

## Predict and verify

What is shown before the deferred view completes?

<details><summary>Reveal after you try it</summary>

The placeholder is shown first; the detail loads when triggered.

</details>

## Stuck?

```bash
./scripts/use-solution.sh --advanced 03
```

Reference solution: `solutions-advanced/03 - deferred details/`. Slides: `slides-advanced/03 - deferred details.pptx`.
