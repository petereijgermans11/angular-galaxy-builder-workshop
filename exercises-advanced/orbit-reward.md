# Mission reward: your galaxy comes to life

**After advanced step 4 · Optional · About 15 minutes**

Captain, the telescope works, your galaxy survives a refresh, and the navigation computer
knows where to jump. Bring the galaxy to life: show your planets orbiting a sun, then
click one to navigate to its resolved detail page.

## Predict

If you create another planet, will you need to add another orbit by hand? Why?

## Build

This bonus builds on **your completed advanced step 4** (or later). It is not a
replacement for step 5 and does not change the numbered reference snapshots.
If you need the step 4 reference, run `./scripts/use-solution.sh --advanced 04`
first; the script moves your current work into a backup.

1. Create `src/app/features/orbit/` and copy the two provided files:

   ```bash
   mkdir -p src/app/features/orbit
   cp examples/orbit/orbit.ts examples/orbit/orbit.spec.ts src/app/features/orbit/
   ```

2. Read `orbit.ts`: it reads `galaxy.planets()` and uses `@for` to create an orbit
   and a `RouterLink` for each planet. CSS animations rotate the rings and counter-rotate
   the planet icons.
3. Add this route to `src/app/app.routes.ts` **before** the `**` fallback:

   ```ts
   {
     path: 'orbit',
     title: 'Galaxy orbit',
     loadComponent: () => import('./features/orbit/orbit').then((m) => m.Orbit),
   },
   ```

4. Run `npm start` and open `http://localhost:4200/orbit`. Click a planet: its
   `/planets/:id` page should open. Create a planet via `/create`, then return to
   `/orbit`; it gets a ring automatically. Remove all planets to see the empty message.
5. Run `npx ng test --watch=false --include 'src/app/features/orbit/orbit.spec.ts'`.

The ring diameters scale to fit the available square, but many planets can make the
rings and links crowded. Keyboard users can focus each planet; reduced-motion settings
stop the animations. The URL still works without a navigation link; optionally add
`<a routerLink="/orbit">Galaxy orbit</a>` to the navigation in `app.html`.

## Reveal

The template reads the shared planets signal. Adding or removing a planet updates
the list, and Angular updates the `@for` views. CSS handles animation, not Angular.
The resolver from step 4 checks the id when a planet link is opened.

## Continue your mission

Go on to advanced step 5 without restoring a snapshot to keep your bonus. Restore
scripts replace `src/app`, so restoring a later reference also moves your orbit work
to the backup; copy it back if you want to keep it. The bonus is not included in
the reference snapshots.

## Challenge

Show a planet's climate in an accessible label, or pause all animations while a
captain hovers over the display. What happens when there are twenty planets?
