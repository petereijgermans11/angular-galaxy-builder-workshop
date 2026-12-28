# Mission reward: power up the station

**After main step 12 · Optional · About 10 minutes**

Captain, the dashboard counts planets, but the crew wants to **see** how much energy
the galaxy can supply. Build a glowing reactor gauge that changes when you remove
or discover a planet.

## Predict

Earth has 100 resources. If you remove it, will the average resource level go up
or down? What should happen when every planet is removed?

## Repair

Continue with your completed **main step 12**. No service, routing or advanced
concepts are needed. If necessary, restore step 12 with
`./scripts/use-solution.sh 12`; your current `src/app` is backed up.

1. Add this computed value inside `App` in `src/app/app.ts`, below the statistics:

   ```ts
   protected energyPercent = computed(() => {
     const count = this.planetCount();
     return count === 0
       ? 0
       : Math.max(0, Math.min(100, this.totalResources() / count));
   });
   ```

   This is the average resource level, clamped to 0–100, not the total resources.
   `computed` is already imported in step 12. The empty galaxy needs a guard to
   avoid dividing by zero.

2. Add this panel in `src/app/app.html`, directly after the statistics section:

   ```html
   <section class="reactor-panel" aria-labelledby="reactor-title">
     <h2 id="reactor-title">⚡ Station reactor</h2>
     <p>Average resources: {{ energyPercent().toFixed(0) }}%</p>
     <div class="reactor-track"
          role="meter"
          aria-label="Average planet resources"
          aria-valuemin="0"
          aria-valuemax="100"
          [attr.aria-valuenow]="energyPercent()">
       <div class="reactor-fill" [style.width.%]="energyPercent()"></div>
     </div>
   </section>
   ```

3. Append this CSS to `src/styles.scss`:

   ```scss
   .reactor-panel {
     margin: 24px 0;
     padding: 20px;
     border: 1px solid #22d3ee;
     border-radius: 16px;
     background: #080d1e;
     color: #f1f5f9;
   }
   .reactor-track {
     height: 28px;
     overflow: hidden;
     border-radius: 14px;
     background: #24304a;
   }
   .reactor-fill {
     height: 100%;
     background: linear-gradient(90deg, #8b5cf6, #22d3ee);
     box-shadow: 0 0 18px #22d3ee;
   }
   @media (prefers-reduced-motion: no-preference) {
     .reactor-fill { transition: width 800ms ease; }
   }
   ```

4. Start the app. The initial gauge is **78.75%** (text rounds to **79%**).
   Remove Earth: the gauge smoothly shrinks to **71.666…%** (text: **72%**).
   Discover a planet: the gauge reflects the new average. Remove all planets:
   the gauge reaches **0%**, without `NaN` or `Infinity`.

## Reveal

The planet signal changes. `planetCount` and `totalResources` derive new values,
then `energyPercent` derives the average. Angular updates the width binding;
CSS animates the visual change. No timer, subscription or effect is needed.
Reduced-motion users still see the correct value, without the transition.

## Continue your mission

This optional reward is not included in numbered snapshots. Continue with your
own code to keep it. In step 16, move the gauge and its computed value into
`Planets`; in step 20, move it to `Dashboard` with the statistics. The global CSS
can stay in place. Restoring a reference replaces `src/app` and backs up your gauge.

## Challenge

Add a second gauge for the percentage of worlds with life. Guard the empty
galaxy again. Predict what happens when you remove the last living world.
