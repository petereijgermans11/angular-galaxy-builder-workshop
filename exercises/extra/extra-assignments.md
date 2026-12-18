Extra assignments
=================

## Level 2 — Advanced Angular

1. **effect()**: log to the console whenever `planetCount` changes.
   ```ts
   constructor() { effect(() => console.log('Planets:', this.galaxy.planetCount())); }
   ```
2. **@defer**: lazy-load `PlanetDetail` on the planets page: `@defer (on viewport) { ... } @placeholder { ... }`.
3. **Custom pipe**: `resources | resourceLevel` returning `Poor | Rich | Legendary`.
4. **toSignal()**: turn `form.valueChanges` into a signal and show a live preview card.
5. **Signal Forms**: rebuild the Planet Creator with Angular's Signal Forms (experimental; compare with the reactive version).
6. **Template-driven variant**: rebuild the creator with `ngModel` and compare the code.
7. **Reusable PlanetCard**: extract a card component with `input()` / `output()` and content projection (`<ng-content />`).

## Level 3 — Extra fun

1. Let a planet explode 💥 and remove it with an animation.
2. Add alien races with their own traits.
3. Let planets collect resources automatically (`interval`).
4. A highscore of the best explorers.
5. Let an AI agent invent planet names and descriptions.

## Tips

 - Debug signals: put `console.log(this.planets())` in a `computed` or an `effect`.
 - Angular DevTools (Chrome extension) shows the component tree and signal graph.
 - Restore any step with `./scripts/use-solution.sh NN`.
