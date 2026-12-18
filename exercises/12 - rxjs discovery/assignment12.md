Assignment 12: RxJS discovery
=============================

> ## Scan the galaxy: an asynchronous discovery with RxJS

**Links**:
 - [RxJS](https://rxjs.dev/guide/overview)
 - [timer](https://rxjs.dev/api/index/function/timer)
 - [takeUntilDestroyed](https://angular.dev/api/core/rxjs-interop/takeUntilDestroyed)

**Steps**:
 - Generate `features/discovery`, add route `discover` and nav link "🚀 Discover".
 - Add `scanning = signal(false)` and `discoveries = signal<NewPlanet[]>([])`.
 - Write `scan()`:

   ```ts
   this.scanning.set(true);
   timer(1500).pipe(
     map(() => randomPlanet()),
     finalize(() => this.scanning.set(false)),
     takeUntilDestroyed(this.destroyRef),
   ).subscribe(planet => {
     this.galaxy.addPlanet(planet);
     this.discoveries.update(found => [planet, ...found]);
   });
   ```

   > `timer` simulates a slow request. `finalize` always runs (also on error). `takeUntilDestroyed` unsubscribes when you leave the page.
 - Write `randomPlanet()` with random name/type/climate/resources and 20% chance of life.
 - Template: a button that is disabled while scanning, a spinner (`<div class="scanner">🛰️</div>`) with the text *Scanning the galaxy...*, and a list of discoveries (`@for`).
 - Write a test with `vi.useFakeTimers()`: after `scan()` and `vi.advanceTimersByTime(1500)` a planet is added.

**Result**:
 - Clicking *Discover* shows a spinner for 1.5s, then a new planet is added to your galaxy.

**Hints**:
 - Click twice quickly: `if (this.scanning()) return;` protects you.

**Bonus**:
 - Replace `timer` with `interval` + `take(3)` for a "deep scan" that finds 3 planets.
 - Add a *cancel* button using `Subscription.unsubscribe()` or `takeUntil`.

**Solution**: `solutions/12 - rxjs discovery`
