# Mission 22: Block forbidden coordinates

**Repair:** A custom validator

## Captain's briefing

The foundry accepts a planet name forbidden by mission rules.

**Mission metaphor:** Name → validator → feedback

**Concept:** `validate()` · **Time:** 10 min

**Goal:** Reject the name 'Pluto' in the planet form.

## Why

Built-in rules (`required`, `min`...) cover the basics. Your own business rules are just a function: return an error object when invalid, nothing when valid.

## What does a custom validator return?

Signal Forms `validate()` attaches a business rule to a schema path. In this exercise a prohibited name returns an error object with a `kind` and message; a valid name returns `undefined`. The field exposes errors through its field state, so the template can show feedback.

Do not confuse this API with a Reactive Forms `ValidatorFn`, which returns a validation-errors object or `null`. Test both valid and invalid names, including any boundaries or case handling required by the rule.

Further reading: [Signal Forms validation](https://angular.dev/guide/forms/signals/validation)

## Level 1 - Follow along

1. Import `validate` from `@angular/forms/signals`.
2. In the schema: `validate(path.name, ({ value }) => ... )`.
3. Return `{ kind, message }` for an error, otherwise `undefined`.
4. Type 'Pluto': the message shows up like any other error.

Code (added or changed lines are what matters):

`features/planet-creator/planet-creator.ts`

```ts
import { Component, inject, signal } from '@angular/core';
import { FormField, FormRoot, form, max, min, minLength, required, validate } from '@angular/forms/signals';
import { NewPlanet, PLANET_TYPES } from '../../core/models/planet.model';
import { Galaxy } from '../../core/services/galaxy';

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
  private galaxy = inject(Galaxy);

  protected planetTypes = PLANET_TYPES;
  protected createdPlanet = signal<string | undefined>(undefined);

  // The model is just a signal. The form wraps it.
  protected model = signal<NewPlanet>(emptyPlanet());

  protected planetForm = form(
    this.model,
    (path) => {
      required(path.name, { message: 'A planet needs a name!' });
      minLength(path.name, 3, { message: 'The name needs at least 3 characters.' });
      // Custom validator: return an error object when invalid, nothing when valid.
      validate(path.name, ({ value }) =>
        value().trim().toLowerCase() === 'pluto'
          ? { kind: 'notAPlanet', message: 'Pluto is a dwarf planet. Pick another name!' }
          : undefined,
      );
      required(path.climate, { message: 'Describe the climate.' });
      min(path.resources, 1, { message: 'Resources must be at least 1.' });
      max(path.resources, 100, { message: 'Resources can be at most 100.' });
    },
    {
      submission: {
        action: async () => {
          const planet = this.model();
          this.galaxy.addPlanet(planet);
          this.createdPlanet.set(planet.name);
          this.planetForm().reset(emptyPlanet());
        },
      },
    },
  );
}
```

## Check your understanding

- Explain the different valid return values for Signal Forms and Reactive Forms validators.

## Level 2 - Try it yourself

Also reject names that contain a number.

## Level 3 - Challenge

Make a validator that checks the name is not already used in the `Galaxy` service.

## Common mistakes

- Returning `null` or `false` instead of `undefined`.
- Forgetting the `kind` - the error list needs a unique key.

## Mission result

The foundry reports a mission-rule violation.

## Predict and verify

What happens if the name is Pluto?

<details><summary>Reveal after you try it</summary>

The validator reports an error and the form stays invalid.

</details>

## Stuck?

```bash
./scripts/use-solution.sh 22
```

Reference solution: `solutions/22 - custom validator/`. Slides: `slides/22 - custom validator.pptx`.
