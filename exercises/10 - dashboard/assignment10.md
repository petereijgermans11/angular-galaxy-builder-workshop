Assignment 10: Dashboard
========================

> ## A mission-control dashboard built from computed signals

**Links**:
 - [Computed signals](https://angular.dev/guide/signals#computed-signals)

**Steps**:
 - In `Galaxy` add computeds: `livingWorlds`, `typeCount` (`new Set(types).size`), `richestPlanet` (reduce) and `planetsByType` (count per `PLANET_TYPES`).
 - In `Dashboard`: `protected readonly galaxy = inject(Galaxy)` and `emoji = PLANET_EMOJI`.
 - Show four `<article class="stat-card">` inside `<section class="stats">`: planets, total resources, living worlds, planet types.
 - Show a list "Your universe by type" with a `badge` per type and the richest planet (`@if (galaxy.richestPlanet(); as richest)`).
 - Open *Planets*, remove a planet, go back: the numbers are right, because the state lives in the service.

**Result**:
 - A dashboard with live statistics.

**Hints**:
 - `planetsByType` returns `{ type, count }[]`, perfect for `@for`.

**Bonus**:
 - Show a percentage bar per type, or the average resources per planet.

**Solution**: `solutions/10 - dashboard`
