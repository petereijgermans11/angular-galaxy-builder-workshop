Assignment 4: A planet detail component
=======================================

> ## Split the details panel into its own component with `input()`

**Links**:
 - [Component inputs](https://angular.dev/guide/components/inputs)

**Steps**:
 - Generate the component:

   ```bash
   ng generate component features/planets/planet-detail --skip-tests --style=none
   ```
 - Move the details markup from `app.html` into `planet-detail.html`.
 - In `planet-detail.ts` add `readonly planet = input.required<Planet>();` and the `emoji` map.
 - In `app.ts` add `PlanetDetail` to `imports`, and in `app.html` use it:

   ```html
   @if (selectedPlanet(); as planet) {
     <app-planet-detail [planet]="planet" />
   }
   ```

   > `input.required` is a signal: read it in the template with `planet()`.

**Result**:
 - Same behaviour, but the details live in a reusable component.

**Hints**:
 - In `planet-detail.html` replace `planet.` with `planet().`.

**Bonus**:
 - Show the detail component twice with two different planets.

**Solution**: `solutions/04 - planet detail component`
