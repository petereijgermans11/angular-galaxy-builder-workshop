Assignment 7: Retrieving data with a service
============================================

> ## Put the galaxy state in a service: signals, `computed()` and `inject()`

**Links**:
 - [Dependency injection](https://angular.dev/guide/di)
 - [Signals](https://angular.dev/guide/signals)
 - [computed](https://angular.dev/guide/signals#computed-signals)

**Steps**:
 - Generate `core/services/galaxy`.
 - Move the planet data in there:

   ```ts
   private readonly _planets = signal<Planet[]>([...]);
   readonly planets = this._planets.asReadonly();
   readonly planetCount = computed(() => this.planets().length);
   readonly totalResources = computed(() =>
     this.planets().reduce((sum, p) => sum + p.resources, 0));
   ```

   > `asReadonly()` lets components read the state but not change it directly.
   > `computed()` recalculates automatically when `planets` changes.
 - Add `addPlanet(planet)` and `removePlanet(id)` using `this._planets.update(...)`.
 - In `Planets` use `protected readonly galaxy = inject(Galaxy);` and show `galaxy.planetCount()` and `galaxy.totalResources()`.
 - Add a `remove` output on `PlanetDetail` (button *Remove planet*) and call `galaxy.removePlanet(id)`. Clear the selection afterwards.
 - Write a unit test `galaxy.spec.ts`: add and remove a planet, check `planetCount` and `totalResources`.

**Result**:
 - Counts update live; removing a planet works from the detail panel.

**Hints**:
 - Never mutate arrays in a signal: create a new array (`[...planets, planet]`, `.filter(...)`).

**Bonus**:
 - Add a computed `livingWorlds` (planets with `hasLife`).

**Solution**: `solutions/07 - retrieving data with a service`
