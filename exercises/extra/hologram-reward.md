# Mission reward: activate the holographic displays

**After main step 14 · Optional · About 5 minutes**

Captain, the planet cards look flat. Turn them into holographic scanner displays:
deep-space gradients, neon borders, scan lines, glowing planet icons and a light
sweep when a card tilts toward the crew.

## Predict

Does hovering over a hologram change the planet data or only its presentation?

## Repair

Continue with your completed **main step 14**. This reward changes only markup
and CSS; no new Angular API or advanced step is needed.

1. In `src/app/features/planets/planet-card/planet-card.html`, change the opening
   article tag to:

   ```html
   <article class="planet-card hologram" tabindex="0" [class.life]="planet().hasLife">
   ```

   Keep the existing contents and closing tag. `tabindex="0"` allows keyboard
   users to preview the visual effect. It does not make the card a button:
   actions added in step 15 still belong to the real buttons inside it.

2. Append the supplied stylesheet **once**, after the existing global styles:

   ```bash
   cat examples/hologram/hologram.scss >> src/styles.scss
   ```

   Read [the CSS](../../examples/hologram/hologram.scss): it targets only cards
   with the `hologram` class. Pseudo-elements draw scan lines and the light sweep,
   with `pointer-events: none` so they cannot intercept buttons.

3. Run `npm start`. Hover over a card with a mouse, then use Tab to focus it.
   The card lifts and tilts, a silver light sweeps across it and its border glows.
   Living planets keep their green border; other planets use cyan.
4. Enable **prefers-reduced-motion: reduce** in DevTools' Rendering panel.
   The neon appearance and focus outline remain, without tilt or light movement.
   On touch devices the design stays readable without depending on hover.
5. Continue to step 15 and check that View and Remove still work. Focus on an
   internal button also lights up its card.

## Reveal

Only presentation changes. `:hover` and `:focus-within` trigger CSS styling;
`perspective` and transforms create depth, and a gradient supplies the shimmer.
The planet input and its data remain untouched. Text and real controls remain
readable and usable without animation.

## Continue your mission

Keep the `hologram` class when editing the card in step 15. This optional reward
is not included in numbered snapshots: restoring a solution replaces `src/app`
and backs up your markup, while the global CSS remains. Re-add the class if needed.

## Challenge

Change the accent color or the planet icon's halo. Keep a distinct keyboard
focus outline and verify that reduced-motion mode has no moving effects.
