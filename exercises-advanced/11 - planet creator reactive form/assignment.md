# Assignment 11: Planet creator

**Concept:** Reactive Forms, validators · **Time:** 30 min

**Goal:** Design your own planet with a validated form.

## Why

A form needs values, validation and submit handling. A reactive form is an object in your class that you can test.

## Level 1 - Follow along

1. Generate `features/planet-creator`, add the route and a nav link.
2. Build the form with `NonNullableFormBuilder` and `Validators`.
3. Template with `[formGroup]`, `formControlName`, `(ngSubmit)`.
4. Add `NewPlanet` and `addPlanet(NewPlanet)` to the model/service.
5. Show errors after `touched`; reset after submit.

Code (added or changed lines are what matters):

`features/planet-creator/planet-creator.ts`

```ts
import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NewPlanet, PLANET_TYPES, PlanetType } from '../../core/models/planet.model';
import { Galaxy } from '../../core/services/galaxy';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-planet-creator',
  templateUrl: './planet-creator.html',
})
export class PlanetCreator {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly galaxy = inject(Galaxy);

  protected readonly planetTypes = PLANET_TYPES;
  protected readonly createdPlanet = signal<string | undefined>(undefined);

  protected readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    type: this.fb.control<PlanetType>('Terrestrial'),
    climate: ['Temperate', Validators.required],
    resources: [50, [Validators.required, Validators.min(1), Validators.max(100)]],
    hasLife: [false],
  });

  protected createPlanet(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const planet: NewPlanet = this.form.getRawValue();
    this.galaxy.addPlanet(planet);
    this.createdPlanet.set(planet.name);
    this.form.reset();
  }
}
```

`features/planet-creator/planet-creator.html`

```html
<h2>Create your own planet 🌍</h2>

<form class="panel" [formGroup]="form" (ngSubmit)="createPlanet()">
  <label for="name">Planet name</label>
  <input id="name" formControlName="name" />
  @if (form.controls.name.touched && form.controls.name.errors; as errors) {
    @if (errors['required']) {
      <p class="error">A planet needs a name!</p>
    } @else if (errors['minlength']) {
      <p class="error">The name needs at least {{ errors['minlength'].requiredLength }} characters.</p>
    }
  }

  <label for="type">Planet type</label>
  <select id="type" formControlName="type">
    @for (type of planetTypes; track type) {
      <option [value]="type">{{ type }}</option>
    }
  </select>

  <label for="climate">Climate</label>
  <input id="climate" formControlName="climate" />
  @if (form.controls.climate.touched && form.controls.climate.hasError('required')) {
    <p class="error">Describe the climate.</p>
  }

  <label for="resources">Resources (1 - 100)</label>
  <input id="resources" type="number" formControlName="resources" />
  @if (form.controls.resources.touched && form.controls.resources.invalid) {
    <p class="error">Resources must be a number between 1 and 100.</p>
  }

  <label>
    <input type="checkbox" formControlName="hasLife" />
    This planet has life 👽
  </label>

  <button type="submit">Create planet 🚀</button>

  @if (createdPlanet(); as name) {
    <p class="success">Planet {{ name }} was added to your universe!</p>
  }
</form>
```

## Level 2 - Try it yourself

Write a test: invalid form adds nothing, valid form adds a planet.

## Level 3 - Challenge

Add a custom validator that forbids the name 'Pluto'.

## Common mistakes

- Missing `ReactiveFormsModule`.
- Showing errors before the field is touched.

## Stuck?

```bash
./scripts/use-solution.sh --advanced 11
```

Reference solution: `solutions-advanced/11 - planet creator reactive form/`. Slides: `slides-advanced/11 - planet creator reactive form.pptx`.
