# Mission 18: Upgrade the foundry

**Repair:** Signal Forms - the modern way

## Captain's briefing

The foundry uses a different state model from the rest of the ship.

**Mission metaphor:** Signal model → form fields → submit

**Concept:** `form()`, `[formField]`, schema validators · **Time:** 25 min

**Goal:** Rebuild the same form with Signal Forms.

## Why

The model is just a signal; the form is a view on it. No `FormGroup` classes, validation is a schema, and everything (value, errors, touched) is a signal - it fits the rest of your app.

## Reactive Forms or Signal Forms?

Reactive Forms uses a `FormGroup` and controls defined in TypeScript. Signal Forms uses a writable model signal and a field tree created with `form()`. Both approaches can validate input and provide field state; choose based on project requirements and existing code.

Here `FormField` connects template inputs to the field tree and model. The schema attaches `required`, `minLength`, `min` and `max` to model paths; `touched()` and `errors()` support feedback. `FormRoot` and the configured submission action handle this workshop's submit flow.

When editing existing data, use a separate model copy if unsaved changes must not modify an object owned elsewhere. A shallow spread only copies the top level; nested objects may need their own copies.

Further reading: [Signal Forms](https://angular.dev/guide/forms/signals/overview)

## Level 1 - Follow along

1. Create a `model = signal({...})`.
2. `planetForm = form(model, schema, { submission: { action } })`.
3. Schema: `required(path.name, {message})`, `minLength`, `min`, `max`.
4. Template: `<form [formRoot]="planetForm">` and `<input [formField]="planetForm.name">`.
5. Errors: `planetForm.name().errors()` and `.touched()`.
6. Compare with step 17 side by side.

Code (added or changed lines are what matters):

`features/planet-creator/planet-creator.ts`

```ts
import { Component, output, signal } from '@angular/core';
import { FormField, FormRoot, form, max, min, minLength, required } from '@angular/forms/signals';
import { NewPlanet, PLANET_TYPES } from '../../core/models/planet.model';

const emptyPlanet = (): NewPlanet => ({
  name: '',
  type: 'Terrestrial',
  climate: 'Temperate',
  resources: 50,
  hasLife: false,
});

@Component({
  imports: [FormField, FormRoot],
  selector: 'app-planet-creator',
  templateUrl: './planet-creator.html',
})
export class PlanetCreator {
  readonly created = output<NewPlanet>();

  protected planetTypes = PLANET_TYPES;
  protected createdPlanet = signal<string | undefined>(undefined);

  // The model is just a signal. The form wraps it.
  protected model = signal<NewPlanet>(emptyPlanet());

  protected planetForm = form(
    this.model,
    (path) => {
      required(path.name, { message: 'A planet needs a name!' });
      minLength(path.name, 3, { message: 'The name needs at least 3 characters.' });
      required(path.climate, { message: 'Describe the climate.' });
      min(path.resources, 1, { message: 'Resources must be at least 1.' });
      max(path.resources, 100, { message: 'Resources can be at most 100.' });
    },
    {
      submission: {
        action: async () => {
          const planet = this.model();
          this.created.emit(planet);
          this.createdPlanet.set(planet.name);
          this.planetForm().reset(emptyPlanet());
        },
      },
    },
  );
}
```

`features/planet-creator/planet-creator.html`

```html
<h2>Create your own planet 🌍</h2>

<form class="panel" [formRoot]="planetForm">
  <label for="name">Planet name</label>
  <input id="name" [formField]="planetForm.name" />
  @if (planetForm.name().touched()) {
    @for (error of planetForm.name().errors(); track error.kind) {
      <p class="error">{{ error.message }}</p>
    }
  }

  <label for="type">Planet type</label>
  <select id="type" [formField]="planetForm.type">
    @for (type of planetTypes; track type) {
      <option [value]="type">{{ type }}</option>
    }
  </select>

  <label for="climate">Climate</label>
  <input id="climate" [formField]="planetForm.climate" />
  @if (planetForm.climate().touched()) {
    @for (error of planetForm.climate().errors(); track error.kind) {
      <p class="error">{{ error.message }}</p>
    }
  }

  <label for="resources">Resources (1 - 100)</label>
  <input id="resources" type="number" [formField]="planetForm.resources" />
  @if (planetForm.resources().touched()) {
    @for (error of planetForm.resources().errors(); track error.kind) {
      <p class="error">{{ error.message }}</p>
    }
  }

  <label>
    <input type="checkbox" [formField]="planetForm.hasLife" />
    This planet has life 👽
  </label>

  <button type="submit">Create planet 🚀</button>

  @if (createdPlanet(); as name) {
    <p class="success">Planet {{ name }} was added to your universe!</p>
  }
</form>
```

## Check your understanding

- Explain which object is the source of form values in each approach.

## Level 2 - Try it yourself

Add a `climate` field to model, schema and template.

## Level 3 - Challenge

Add a custom rule: the name may not be 'Pluto'.

## Common mistakes

- Forgetting `[formRoot]` so submit reloads the page.
- Importing from `@angular/forms` instead of `@angular/forms/signals`.

## Mission result

The creator now uses Signal Forms.

**Wow moment:** Create a planet and see it join your galaxy.

## Predict and verify

Does [formField] need a separate input handler?

<details><summary>Reveal after you try it</summary>

No. It connects the field to the model signal.

</details>

## Stuck?

```bash
./scripts/use-solution.sh 18
```

Reference solution: `solutions/18 - signal forms/`. Slides: `slides/18 - signal forms.pptx`.
