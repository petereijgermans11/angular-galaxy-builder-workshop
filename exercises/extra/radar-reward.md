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
    animation: radar-arrival 900ms ease-out;
  }

  @keyframes radar-arrival {
    0% {
      opacity: 0;
      transform: scale(0.85);
      border-color: #67e8f9;
      box-shadow:
              0 0 12px #67e8f9,
              0 0 28px #22d3ee,
              0 0 56px rgba(34, 211, 238, 0.95),
              0 0 90px rgba(139, 92, 246, 0.75);
    }
    55% {
      opacity: 1;
      transform: scale(1.03);
      border-color: #a5f3fc;
      box-shadow:
              0 0 14px #67e8f9,
              0 0 34px #22d3ee,
              0 0 64px rgba(34, 211, 238, 0.9),
              0 0 96px rgba(139, 92, 246, 0.7);
    }
    100% {
      opacity: 1;
      transform: scale(1);
      border-color: var(--surface-2);
      box-shadow: none;
    }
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
