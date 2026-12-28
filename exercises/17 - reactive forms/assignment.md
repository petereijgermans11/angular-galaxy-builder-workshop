# Mission 17: Open the planet foundry

**Repair:** Reactive Forms

## Captain's briefing

The crew cannot create a new planet.

**Mission metaphor:** Form controls → validation → planet

**Concept:** `FormBuilder`, `FormGroup`, validators · **Time:** 25 min

**Goal:** Create your own planet with a form.

## Why

Forms need values, validation and submit handling. Reactive Forms is the established, well-known approach: a form object that lives in your class.

## How does a Reactive Form work?

A `FormGroup` collects named controls, their current values and their validation state. `ReactiveFormsModule` supplies template directives such as `[formGroup]` and `formControlName`; the form and validators are defined in the component class.

`NonNullableFormBuilder` creates non-nullable controls that reset to their initial values. `.value` excludes disabled controls for an enabled group; `getRawValue()` includes them. This solution marks controls touched and stops submission when invalid, then emits the valid planet.

A submit button in a form triggers form submission and also supports Enter. Use `type="button"` for a button that should not submit. Show useful validation feedback near the relevant field.

Further reading: [Reactive Forms](https://angular.dev/guide/forms/reactive-forms)

## Level 1 - Follow along

1. Generate `features/planet-creator`.
2. Build the form with `NonNullableFormBuilder` and `Validators`.
3. Template: `[formGroup]`, `formControlName`, `(ngSubmit)`.
4. Emit the new planet with `output()`; `Planets` adds it with a new id.

Code (added or changed lines are what matters):

`features/planet-creator/planet-creator.ts`

```ts
import { Component, inject, output, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NewPlanet, PLANET_TYPES, PlanetType } from '../../core/models/planet.model';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-planet-creator',
  templateUrl: './planet-creator.html',
})
export class PlanetCreator {
  private readonly fb = inject(NonNullableFormBuilder);

  readonly created = output<NewPlanet>();

  protected planetTypes = PLANET_TYPES;
  protected createdPlanet = signal<string | undefined>(undefined);

  protected form = this.fb.group({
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
    this.created.emit(planet);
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

## Check your understanding

- Explain why `getRawValue()` and `.value` can differ when a control is disabled.

## Level 2 - Try it yourself

Add a `climate` field with `Validators.required`.

## Level 3 - Challenge

Show validation messages only after a field is touched.

## Common mistakes

- Missing `ReactiveFormsModule` in `imports`.
- Control name typos.

## Mission result

A valid form creates a new world.

## Predict and verify

What happens when an invalid form is submitted?

<details><summary>Reveal after you try it</summary>

The form marks controls touched and does not emit a planet.

</details>

## Stuck?

```bash
./scripts/use-solution.sh 17
```

Reference solution: `solutions/17 - reactive forms/`. Slides: `slides/17 - reactive forms.pptx`.
