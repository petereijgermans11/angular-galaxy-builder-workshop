Assignment 2: A typed model
===========================

> ## Give planets a real type instead of `any`

**Links**:
 - [TypeScript interfaces](https://www.typescriptlang.org/docs/handbook/2/objects.html)

**Steps**:
 - Create `src/app/core/models/planet.model.ts`.
 - Define a union type `PlanetType = 'Terrestrial' | 'Gas Giant' | 'Ice' | 'Desert'`.
 - Define an `interface Planet` with `id: number`, `name`, `type: PlanetType`, `climate`, `resources: number` and `hasLife: boolean`.
 - Export a `PLANET_EMOJI: Record<PlanetType, string>` map (🌍 🪐 🧊 🏜️).
 - Use `signal<Planet[]>([])` in `app.ts` and give each planet `hasLife`.
 - Expose the emoji map in the component (`protected readonly emoji = PLANET_EMOJI`) and show `{{ emoji[planet.type] }}` in front of the name.

   > A union type makes typos impossible: `type: 'Deserts'` is a compile error.

**Result**:
 - Same list, now with a different emoji per planet type and full type safety.

**Hints**:
 - Add a typo in a planet type and see the error in your editor.

**Bonus**:
 - Add a `population` property. What breaks, and where does TypeScript tell you?

**Solution**: `solutions/02 - typed model`
