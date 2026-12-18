Explanation: the Galaxy Builder project
=======================================

## Folder layout at the end of the workshop

```
src/app/
├── core/
│   ├── models/planet.model.ts        Planet type, emoji map
│   └── services/
│       ├── galaxy.ts                 signals + HTTP calls (the "store")
│       └── in-memory-data.ts         fake backend
├── features/
│   ├── dashboard/                    statistics
│   ├── planets/                      container, planet-list, planet-detail, planet-page
│   ├── planet-creator/               reactive form
│   └── discovery/                    RxJS scanner
├── app.ts / app.html                 shell with navigation
├── app.routes.ts
└── app.config.ts
```

## Naming (Angular 22)

New CLI versions generate `planet-list.ts` and class `PlanetList` (no `.component` suffix),
and services use the `@Service()` decorator. Generate things with e.g.:

```bash
ng generate component features/planets/planet-list --skip-tests --style=none
ng generate service core/services/galaxy
```

## Restore backup

Every solution in `solutions-advanced/NN - name/app` is a full `src/app`. To jump to a step:

```bash
./scripts/use-solution.sh --advanced 05
```

Your own work is saved to `src/app.backup-<timestamp>`.

## Tests

`npm test` runs vitest. Keep it green; the solutions all have passing tests.
