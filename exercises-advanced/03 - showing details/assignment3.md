Assignment 3: Showing details
=============================

> ## Click a planet and show its details with `@if` and `@switch`

**Links**:
 - [Control flow](https://angular.dev/guide/templates/control-flow)
 - [Event listeners](https://angular.dev/guide/templates/event-listeners)

**Steps**:
 - Add `selectedPlanet = signal<Planet | undefined>(undefined)` to `app.ts`.
 - Add a button `view..` to each list item with `(click)="onPlanetSelected(planet)"`, and implement the method (`this.selectedPlanet.set(planet)`).
 - Below the list show a panel when a planet is selected:

   ```html
   @if (selectedPlanet(); as planet) {
     <section class="panel"> ... </section>
   }
   ```

   > `as planet` gives the unwrapped value a name, so you don't need to call the signal again.
 - Show id, type, climate, resources and whether there is life (`planet.hasLife ? 'Yes! 👽' : 'None detected'`).
 - Add a `@switch (planet.type)` with a short description per type (`@case ('Ice') { ... }`).

**Result**:
 - Clicking *view..* shows the planet's details and a type-specific description.

**Hints**:
 - Use class `panel` for the section, `muted` for the description.

**Bonus**:
 - Add a `close` button that clears the selection.

**Solution**: `solutions/03 - showing details`
