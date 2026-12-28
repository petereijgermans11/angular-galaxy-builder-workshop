Extra assignments
=================

For participants who are done early, or as homework. None of this is part of the guided programme.

## Mission reward

After step 11, [light up the radar](radar-reward.md) with a brief arrival animation.
After main step 12, [power up the station](energy-reward.md): turn computed statistics
into a glowing reactor gauge that animates when planets change (about 10 minutes).
After main step 14, [activate holographic displays](hologram-reward.md): neon cards
with scan lines, depth and a light sweep on mouse hover or keyboard focus (about 5 minutes).
After main step 21, [launch the deep-space radar](probe-reward.md): a rotating beam
and glowing contact driven by the existing scanning signal (about 5 minutes).
After advanced step 4, [bring your galaxy to life](../../exercises-advanced/orbit-reward.md)
with an orbiting planet display and clickable destinations.

## Your own extensions

Pick one and build it on top of the finished app (`./scripts/use-solution.sh final`).

1. **effect()**: log to the console whenever `planetCount` changes.
2. **@defer**: lazy-load `PlanetDetail`: `@defer (on viewport) { ... } @placeholder { ... }`.
3. **Custom pipe**: `resources | resourceLevel` returning `Poor | Rich | Legendary`.
4. **Favourites**: toggle favourites and show them on the dashboard.
5. **Persist** the planets in `localStorage` with an `effect()`.
6. **Planet explosion** 💥 with a CSS animation before removal.
7. **Alien races** with their own traits.

## More HTTP

HTTP with `httpResource` is the optional step 24. Advanced step 1 keeps it and adds
an interceptor for request timing plus a reload button for recovery, using the same JSON endpoint.
The old in-memory API implementation remains available in git tag `advanced-step-13`.

## AI idea (optional)

Let an AI service invent planet names and descriptions. Start with a `PlanetNamer` service that returns
a hard-coded Observable, then swap the implementation for a real API call. Keep the mock so the app
works without an API key.

## Tips

- Debug signals: `console.log(this.planets())` in a `computed` or an `effect`.
- Angular DevTools (Chrome extension) shows the component tree and signal graph.
- Restore any step with `./scripts/use-solution.sh NN`.
