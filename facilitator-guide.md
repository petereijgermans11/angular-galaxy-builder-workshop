Facilitator guide
=================

## Before the workshop
 - Participants install Node.js 22+ and an editor; run `npm install` and `npm start` once.
 - Keep the final solution (`./scripts/use-solution.sh final`) running on your own machine as the demo.
 - Test the wifi/npm registry; ask everyone to clone the repo in advance.
 - Open `slides/00 - galaxy-builder-complete.pptx` (or the deck per step). Speaker notes hold the *why*.

## Principle
 - Show something working first. One new concept per step.
 - Per step: present the captain's **problem and metaphor** → explain why → **follow along** → **try it yourself** → optional **challenge**.
 - End with the prediction question. Let participants predict before verifying in the app; the answer is in the slide notes and the assignment's expandable reveal.
 - Never wait for the challenge; keep the group together.

## Half-day timing

| Time | Part | Do |
| --- | --- | --- |
| 13:00 | Setup (0) | Show the final app. Everyone runs `npm start`. |
| 13:15 | Steps 1–6 | Plain properties and events only. **No signals.** Say: "we will see a problem later". |
| 13:55 | Steps 7–10 | `@for`, typed model, `filter` (immutable update), `@if/@switch`. |
| 14:30 | Break | |
| 14:45 | Steps 11–13 | **Live demo in step 11:** `setTimeout` + plain array = nothing happens → signal fixes it. Draw the signal graph for `computed`. |
| 15:30 | Steps 14–15 | Extract the card, `input()` down, `output()` up. |
| 15:45 | Own work | `exercises/extra`. Walk around; pair up. |
| 16:30 | Demos | 2 minutes per volunteer. |

Steps 16–24 are the second half day / self-study. Timings per step are in `slides/build/steps.py`.

## Live-code moments
 - Step 11: the bug, then the fix.
 - After step 11: optional five-minute [radar glow](exercises/extra/radar-reward.md); reduced-motion users see a static card.
 - After step 12: optional ten-minute [reactor gauge](exercises/extra/energy-reward.md).
   Predict before removing Earth: 78.75% becomes 215/3%. Remove all planets: 0%, not NaN.
   Explain that computed updates the value and CSS animates the width.
 - After step 14: optional five-minute [holographic displays](exercises/extra/hologram-reward.md).
   Demonstrate mouse hover, keyboard focus and reduced-motion mode. The effect is CSS only;
   step 15's real buttons remain usable.
 - Step 18: build Signal Forms next to the Reactive version of step 17 (`git diff step-17 step-18`).
 - Step 19: explain why the service survives navigation (step 20).
 - Step 21: `timer` → `map` → `finalize`; explain "state = signal, events over time = RxJS".
 - After step 21: optional five-minute [deep-space radar](exercises/extra/probe-reward.md).
   Predict what stops the beam: finalize changes the signal, Angular changes the class,
   CSS stops animating. Keep status text and respect reduced motion.
 - Step 22–24 are short: custom validator, `:id` in the URL, and optional `httpResource` (step 24 can be skipped).

## Advanced track
 - Start at `./scripts/use-solution.sh --advanced 00` (= main solution 24).
 - `exercises-advanced/` + `slides-advanced/`: eight follow-on steps, each with three levels.
 - 1 (15 min): keep httpResource. Measure requests with an interceptor and finalize; block the JSON URL in Chrome DevTools, reload, unblock and use found.reload(). Explain shared logging vs. page feedback; a duration log is not a success indicator.
 - 2: create/remove a planet, refresh, and show it persists. Corrupt the galaxy-builder-v1 key to demonstrate the warning.
 - 3: keep detail rendering manual in tests; demonstrate viewport-triggered loading in the browser.
 - 4: open /planets/99 to show the resolver redirect, then navigate between valid ids.
 - After 4: optional 15-minute [orbit reward](exercises-advanced/orbit-reward.md). Click a moving planet, add another, then revisit the orbit. Keep this bonus when continuing to 5; reference restores replace `src/app` and back it up.
 - 5: toggle the scanner offline before navigating. canMatch is not an authorization boundary and does not evict an already-open route.
 - 6: OnPush is already the Angular 22 default. Demonstrate a new input reference, not a promised performance gain.
 - 7: heading, body and actions are projected; events still belong to the parent.
 - 8: show the exact 49/50 and 79/80 resource thresholds.
 - Restore with `./scripts/use-solution.sh --advanced NN`.

## Pitfalls
 - Forgetting `()` when reading a signal.
 - Mutating arrays in place (`push`) instead of creating a new array.
 - Forgetting to add a component to `imports`.
 - Signal Forms: import from `@angular/forms/signals`; use `[formRoot]` on the form.
 - Participants falling behind: `./scripts/use-solution.sh NN` (their work is backed up).

## Tags
`step-01 … step-24` and `final` contain the solutions: `git checkout step-07`.
`advanced-*` tags keep the older signals-first track. Use the restore script for the new continuation.

## Validation
Every solution builds and passes `npm test`.
