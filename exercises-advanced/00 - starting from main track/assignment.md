# Advanced 0: Start from the finished main track

This track extends Galaxy Builder. It does not repeat the beginner assignments.

## Why

Use an already-working app so each advanced assignment can focus on one deeper concept.
The starting snapshot is exactly main solution 24, including Signal Forms and httpResource.
No server or API key is required: `public/extra-planets.json` is served by Angular.

## Level 1 - Follow along

1. Run `./scripts/use-solution.sh --advanced 00`.
2. Run `npm start` and open Dashboard, Planets, Create, Discover and Import.
3. Create a planet and open its Page link.
4. Open `slides-advanced/00 - galaxy-builder-advanced-complete.pptx`.

## Level 2 - Try it yourself

Use the main app once: filter a planet, view its details and import the JSON planets.
Refresh the page: changes are currently lost. Advanced step 2 fixes that.

## Level 3 - Challenge

Identify which code uses signals for state and which uses RxJS for events over time.

## New outcome

The eight advanced steps add retryable HTTP, persisted galaxy state, deferred details,
resolved routes, a scanner feature guard, explicit OnPush, projected panels and resource badges.
OnPush is already the Angular 22 default; that step teaches when updates occur.

## Stuck?

```bash
./scripts/use-solution.sh --advanced 00
./scripts/use-solution.sh --advanced final
```

Your current `src/app` is backed up by the script.
Run `./scripts/restore-work.sh` to return to your own code.
The old `advanced-*` tags are the previous track, not this continuation.
