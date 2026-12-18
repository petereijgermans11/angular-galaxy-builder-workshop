Assignment 8: Search and filter
===============================

> ## Find your planet fast with signals and `computed()`

**Links**:
 - [Computed signals](https://angular.dev/guide/signals#computed-signals)

**Steps**:
 - In `Planets` add two signals: `searchTerm = signal('')` and `typeFilter = signal<PlanetType | 'All'>('All')`.
 - Add a computed `filteredPlanets` that filters `galaxy.planets()` on name (case-insensitive) and type.
 - Add a toolbar to the template:

   ```html
   <div class="toolbar">
     <input placeholder="Search planets..." (input)="onSearch($event)" />
     <select (change)="onTypeChange($event)">
       <option value="All">All types</option>
       @for (type of planetTypes; track type) { <option [value]="type">{{ type }}</option> }
     </select>
   </div>
   ```
 - Pass `filteredPlanets()` to `<app-planet-list>`.
 - Show `Showing X of Y planets`.

   > Nobody calls "refresh" — `computed()` knows it depends on 3 signals and updates itself.

**Result**:
 - Typing in the search box and choosing a type filters the list instantly.

**Hints**:
 - `(event.target as HTMLInputElement).value` gives you the typed text.
 - Export `PLANET_TYPES` from the model for the dropdown.

**Bonus**:
 - Add a checkbox "Only worlds with life 👽".
 - Sort by resources (descending) in the computed.

**Solution**: `solutions/08 - search and filter`
