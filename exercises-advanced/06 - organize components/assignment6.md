Assignment 6: Organize the components
=====================================

> ## Move list and details into a `Planets` container component

**Links**:
 - [Component composition](https://angular.dev/guide/components)

**Steps**:
 - Generate `features/planets` (component `Planets`).
 - Move the planets signal, `selectedPlanet`, `onPlanetSelected`, the list and the detail into it.
 - `App` now only contains the header and `<app-planets />`.

   > Container (smart) components own the state; list/detail (dumb) components only get inputs and emit outputs.

**Result**:
 - The app looks the same; the structure is clean.

**Hints**:
 - Restructure by moving files and imports; the browser should not change.

**Bonus**:
 - Run `npm test`. Fix `app.spec.ts` so it matches the new header.

**Solution**: `solutions/06 - organize components`
