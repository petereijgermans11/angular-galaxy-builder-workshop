Extra assignments
=================

For participants who are done early, or as homework. None of this is part of the guided programme.

## Level 22 - Your own extensions

Pick one and build it on top of the finished app (`./scripts/use-solution.sh final`).

1. **effect()**: log to the console whenever `planetCount` changes.
2. **@defer**: lazy-load `PlanetDetail`: `@defer (on viewport) { ... } @placeholder { ... }`.
3. **Custom pipe**: `resources | resourceLevel` returning `Poor | Rich | Legendary`.
4. **Favourites**: toggle favourites and show them on the dashboard.
5. **Persist** the planets in `localStorage` with an `effect()`.
6. **Planet explosion** 💥 with a CSS animation before removal.
7. **Alien races** with their own traits.

## HTTP (optional)

HTTP is not part of the guided programme. A complete version with `HttpClient` and an in-memory API
(including a planet detail route with route params) lives in `solutions-advanced/` and
`exercises-advanced/` (assignments 13 and 14).

## AI idea (optional)

Let an AI service invent planet names and descriptions. Start with a `PlanetNamer` service that returns
a hard-coded Observable, then swap the implementation for a real API call. Keep the mock so the app
works without an API key.

## Tips

- Debug signals: `console.log(this.planets())` in a `computed` or an `effect`.
- Angular DevTools (Chrome extension) shows the component tree and signal graph.
- Restore any step with `./scripts/use-solution.sh NN`.
