Assignment 1: Displaying data
=============================

> ## Show the first planets in a list with `@for`

**Links**:
 - [Control flow](https://angular.dev/guide/templates/control-flow)
 - [Signals](https://angular.dev/guide/signals)

**Steps**:
 - In `app.ts` add a signal `planets = signal<any[]>([])` (we'll add a proper type in the next assignment).
 - Implement `ngOnInit()` (`implements OnInit`) and fill the signal with 4 planets:

   ```ts
   this.planets.set([
     { id: 1, name: 'Earth', type: 'Terrestrial', climate: 'Temperate', resources: 100 },
     // Mars (Desert), Neptune (Ice), Jupiter (Gas Giant) ...
   ]);
   ```
 - In `app.html` show them in a `<ul class="planet-list">`:

   ```html
   @for (planet of planets(); track planet.id) {
     <li>🪐 {{ planet.name }} ...</li>
   } @empty {
     <li>No planets discovered yet!</li>
   }
   ```

   > `track` tells Angular how to identify an item, so it can reuse DOM elements efficiently. It is required.
   > `@empty` is shown when the list is empty. Try `planets.set([])`.

**Result**:
 - Four planets with their resources are listed.

**Hints**:
 - Signals are read with `()` in the template: `planets()`.

**Bonus**:
 - Show the number of planets in the header.

**Solution**: `solutions/01 - displaying data`
