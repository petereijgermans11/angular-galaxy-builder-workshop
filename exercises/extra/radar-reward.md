# Mission reward: light up the radar

**After main step 11 · Optional · About 5 minutes**

Captain, your radar can now discover planets after a delay. Give each new card a
brief arrival glow so the crew can spot the discovery.

## Predict

When the signal adds one planet, will every existing card animate again?

## Repair

At main step 11 or later, append this CSS to `src/styles.scss`:

```scss
@media (prefers-reduced-motion: no-preference) {
  .planet-card {
    animation: radar-arrival 700ms ease-out;
  }

  @keyframes radar-arrival {
    from { opacity: 0; transform: scale(0.85); box-shadow: 0 0 24px #22d3ee; }
    to { opacity: 1; transform: scale(1); box-shadow: none; }
  }
}
```

Click **Discover a planet**. After 1.5 seconds the new card appears with a glow.
The existing cards also animate when first rendered. Reduced-motion settings skip
the animation. `@for (...; track planet.id)` helps Angular reuse existing views,
so adding one planet does not normally recreate all existing cards.

This is an optional visual extension, not part of the numbered solution snapshots.
If you restore another solution with `use-solution.sh`, it replaces `src/app` but
does not replace this global stylesheet.
