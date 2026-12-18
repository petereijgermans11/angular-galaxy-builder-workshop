Assignment 5: A planet list component
=====================================

> ## Child → parent communication with `output()`

**Links**:
 - [Component outputs](https://angular.dev/guide/components/outputs)

**Steps**:
 - Generate `features/planets/planet-list`.
 - Move the `<ul>` from `app.html` into it. Give it `planets = input.required<Planet[]>()`.
 - Add `planetSelected = output<Planet>()`. Emit it when *view..* is clicked: `planetSelected.emit(planet)`.
 - In the app: `<app-planet-list [planets]="planets()" (planetSelected)="onPlanetSelected($event)" />`.

   > `input` = data goes down, `output` = events go up.

**Result**:
 - Same UI. `app.html` is now very small.

**Hints**:
 - `PlanetList` must be in the `imports` of the parent.

**Bonus**:
 - Highlight the selected planet (pass `selectedId` as an extra input).

**Solution**: `solutions/05 - planet list component`
