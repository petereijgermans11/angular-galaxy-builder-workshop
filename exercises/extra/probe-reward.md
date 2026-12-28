# Mission reward: launch the deep-space radar

**After main step 21 · Optional · About 5 minutes**

Captain, the space probe works, but its console only shows an antenna. Build a
neon radar with concentric rings, a rotating scan beam and a glowing contact point
when a discovery arrives.

## Predict

What stops the scan beam after the planet arrives: CSS, RxJS or the signal?

## Repair

Continue with your completed **main step 21**. No advanced concepts or new
TypeScript code are needed.

1. In `src/app/features/discovery/discovery.html`, replace only the existing
   `<div class="radar" ...>📡</div>` with:

   ```html
   <div class="probe-display"
        [class.active]="scanning()"
        [class.contact]="!scanning() && discoveries().length > 0"
        aria-hidden="true">
     <span class="probe-core">📡</span>
   </div>
   ```

   Keep the existing status paragraph, button and discovery list. The decorative
   radar is hidden from assistive technology; add `role="status"` to the existing
   paragraph so its scan status is announced.

2. Append the stylesheet once:

   ```bash
   cat examples/probe/probe.scss >> src/styles.scss
   ```

3. Open `/discover` and click **Discover a new planet**. The green beam rotates
   while scanning. After 1.5 seconds it stops, a contact glows and the discovered
   planet appears in the existing list. The button is disabled during scanning.
4. Scan again: the contact disappears while the beam searches and returns when
   the discovery arrives. No CSS timer is used to guess when the request finishes.
5. Enable reduced motion in DevTools: the radar still indicates scanning and
   contact through static styling, without rotation. The text remains available.

## Reveal

RxJS `finalize` sets `scanning` to false when the operation ends. Angular removes
the `active` class, so the CSS animation stops. The discovery list supplies the
contact state. The cosmetic contact is not a real position measurement.

## Continue your mission

This optional reward is not in the numbered snapshots. Continue with your own code
to keep it; restoring a reference backs up and replaces `src/app`, while global
CSS stays. Re-add the radar markup if needed.

## Challenge

Show `discoveries().length` next to the radar. Explain why that is a signal read,
while the scan timer belongs to RxJS.
