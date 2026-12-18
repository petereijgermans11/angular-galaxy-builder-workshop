# 🌌 Galaxy Builder — Angular Workshop

**Build your own universe with modern Angular.**

You build one app during the whole workshop: an interactive space-exploration app where you
browse planets, search and filter them, create new worlds, scan the galaxy for new discoveries
and watch your statistics grow.

## What you learn

| Angular topic | In Galaxy Builder |
| --- | --- |
| Standalone components, `@for` / `@if` / `@switch` / `@empty` | Planet cards |
| `input()` / `output()` | Planet list ↔ planet detail |
| Services + `inject()` | The `Galaxy` service |
| Signals, `computed()`, `asReadonly()` | State, search, filter, statistics |
| Routing (lazy, params, input binding) | Dashboard, Planets, Create, Discover |
| Reactive Forms | Planet Creator |
| RxJS | Discovery (`timer`, `map`, `switchMap`, `finalize`) |
| HttpClient | In-memory API |
| Unit tests | Service and component tests (vitest) |

## Programme (half a day)

| Time | Part | Assignments |
| --- | --- | --- |
| 13:00 | Introduction | 0 |
| 13:15 | Setup & components | 1 – 6 |
| 13:45 | Signals & state | 7 – 8 |
| 14:25 | Break ☕ | |
| 14:35 | Routing & Reactive Forms | 9 – 11 |
| 15:10 | RxJS & HTTP | 12 – 14 |
| 15:40 | Challenge & demo | 15 |

## Getting started

```bash
npm install
npm start          # http://localhost:4200
npm test
```

You need Node.js 22+ and an editor (WebStorm / VS Code).

## How the repo is organised

```
exercises/     the assignments, one folder per step (start at 00)
solutions/     a complete, working src/app for every step
scripts/       use-solution.sh
src/           your workspace — src/app starts as an empty Angular app
```

Every assignment builds on the previous one. Stuck, or behind? Jump to the solution of the
previous step:

```bash
./scripts/use-solution.sh 06      # src/app = solution of assignment 06
./scripts/use-solution.sh final   # the finished app
```

Your own work is moved to `src/app.backup-<timestamp>` — nothing gets lost.
Git tags `step-00 … step-14` and `final` contain the same solutions (`git checkout step-06`).

The global neon theme (`src/styles.scss`) and all dependencies are already in place, so you
can focus on Angular, not on CSS.

## Trainers

See [facilitator-guide.md](facilitator-guide.md).
