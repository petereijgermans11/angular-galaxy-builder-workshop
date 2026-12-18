# 🌌 Galaxy Builder — Angular Workshop

**Build your own universe with modern Angular — one small step at a time.**

You build one app: an interactive space-exploration app with planet cards, search and filter,
a planet creator, a dashboard and a scanner that discovers new worlds.

Didactic idea: **first build something visible, then add one new Angular concept per step.**
No Signals, Services, Routing and Forms all at once. Signals only appear in step 11, when you
hit a real bug that they solve.

Every assignment has three levels: **Follow along** → **Try it yourself** → **Challenge**,
and its own slide deck (`slides/`) showing *how* to implement it and *why*.

## The 24 steps

| # | Step | New concept |
| --- | --- | --- |
| 1 | Start the project | CLI, project structure |
| 2 | Hello Galaxy | Component, template |
| 3 | One planet | Interpolation |
| 4 | A planet card | HTML + CSS |
| 5 | Property & class binding | `[property]`, `[class.x]` |
| 6 | Handle a click | `(click)` |
| 7 | Many planets | Arrays, `@for` |
| 8 | A typed model | Interface |
| 9 | Remove a planet | Events with arguments |
| 10 | Planet details | `@if`, `@switch` |
| 11 | **Signals** | `signal()` |
| 12 | Computed statistics | `computed()` |
| 13 | Search & filter | Signals as input state |
| 14 | Planet card component | `input()` |
| 15 | Component output | `output()` |
| 16 | Container components | Smart vs. presentational |
| 17 | Reactive Forms | `FormBuilder`, validators |
| 18 | **Signal Forms** | `form()`, `[formField]` |
| 19 | A service | `@Service()`, `inject()` |
| 20 | Routing | Lazy routes, `RouterLink` |
| 21 | RxJS discovery | `timer`, `pipe`, `takeUntilDestroyed` |
| 22 | A custom validator | `validate()` |
| 23 | Route parameters | `:id`, `withComponentInputBinding()` |
| 24 | HTTP *(optional)* | `httpResource` |

HTTP, the in-memory API, route params and AI are *not* in the guided path; see
`exercises/extra` and `solutions-advanced/`.

## Advanced track (14 steps, signals-first)

For participants who already know Angular basics. Same format as the main track: three levels per
assignment and a PPTX per step (`slides-advanced/`). It starts with signals and a service right away and
includes `HttpClient` with an in-memory API.

| # | Step | # | Step |
| --- | --- | --- | --- |
| 1 | Displaying data | 8 | Search & filter |
| 2 | Typed model | 9 | Routing |
| 3 | Showing details | 10 | Dashboard |
| 4 | Detail component | 11 | Planet creator (Reactive Form) |
| 5 | List component (`output()`) | 12 | RxJS discovery |
| 6 | Container component | 13 | HTTP + in-memory API |
| 7 | Service with signals | 14 | Route parameters |

Assignments: `exercises-advanced/` · solutions: `solutions-advanced/` ·
restore: `./scripts/use-solution.sh --advanced 07` · tags: `advanced-step-00 … advanced-step-14`.

## Programme

### Half day (13:00 – 16:45)

| Time | Part | Steps |
| --- | --- | --- |
| 13:00 | Setup & intro | 0 |
| 13:15 | Templates, binding, events (live-coded in a fast pace) | 1 – 6 |
| 13:55 | Lists, model, details | 7 – 10 |
| 14:30 | Break ☕ | |
| 14:45 | Signals, computed, filter | 11 – 13 |
| 15:30 | Components with `input()` / `output()` | 14 – 15 |
| 15:45 | **Own assignments** (extensions + help) | `exercises/extra` |
| 16:30 | Demos & wrap-up | |

Steps 16 – 24 (containers, forms, service, routing, RxJS, validator, route params, HTTP) are the **second half day** or self-study.

### Full day

Steps 1 – 24 in order (24 is optional), about 7 hours of guided work plus breaks.

## Getting started

```bash
npm install
npm start          # http://localhost:4200
npm test
```

You need Node.js 22+ and an editor (WebStorm / VS Code).

## How the repo is organised

```
exercises/            assignment.md per step (Follow along / Try it yourself / Challenge)
slides/               one PPTX per step + 00 - galaxy-builder-complete.pptx
slides-advanced/      the same for the advanced track
solutions/            a complete, working src/app for every step (01 – 24)
solutions-advanced/   the older, signals-first track incl. HttpClient + detail route
exercises-advanced/   assignments (three levels) for the advanced track
scripts/              use-solution.sh
src/                  your workspace — src/app starts as the minimal "Hello Angular" app
```

Stuck, or behind? Jump to a solution:

```bash
./scripts/use-solution.sh 06      # src/app = solution of assignment 06
./scripts/use-solution.sh final   # the finished app
```

Your own work is moved to `src/app.backup-<timestamp>`. Git tags `step-01 … step-24` and `final`
contain the same solutions (`git checkout step-06`).

## Slides

`slides/build/` holds the generator (`python slides/build/build.py`, needs `python-pptx`).
Content lives in `slides/build/steps.py` (main) and `steps_advanced.py` (advanced); it produces both the slides and the assignment markdown,
with code pulled from the real solutions (new lines in green). Speaker notes contain the *why*.

## Trainers

See [facilitator-guide.md](facilitator-guide.md).
