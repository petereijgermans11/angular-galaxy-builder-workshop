# 🌌 Galaxy Builder — Angular Workshop

**Captain, repair your space station and bring its galaxy to life — one Angular step at a time.**

You build one app: an interactive space-exploration app with planet cards, search and filter,
a planet creator, a dashboard and a scanner that discovers new worlds.

Didactic idea: **first build something visible, then add one new Angular concept per step.**
No Signals, Services, Routing and Forms all at once. Signals only appear in step 11, when you
hit a real bug that they solve.

Each mission begins with a problem and a small visual metaphor. Repair it through
**Follow along** → **Try it yourself** → **Challenge**, then predict and verify the result.
Each step has its own slide deck (`slides/`) showing *how* to implement it and *why*.

Optional rewards: after main step 11, [light up the radar](exercises/extra/radar-reward.md);
after main step 12, [power up the station](exercises/extra/energy-reward.md) with an animated
reactor gauge (about 10 minutes);
after main step 14, [activate holographic displays](exercises/extra/hologram-reward.md)
with neon cards and a light sweep (about 5 minutes);
after main step 21, [launch the deep-space radar](exercises/extra/probe-reward.md)
with a scan beam that stops when discovery completes (about 5 minutes);
after advanced step 4, [make your planets orbit](exercises-advanced/orbit-reward.md)
and click through to their pages. The orbit bonus takes about 15 minutes and is not
part of the numbered solution snapshots.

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

Custom validation and route params are short steps in the main track. HTTP is optional (24).
AI is outside the programme; see `exercises/extra`.

## Advanced track: build on the finished app

This is a continuation, not a faster route to the same app. Start from main solution 24
(`./scripts/use-solution.sh --advanced 00`). The endpoint remains the bundled JSON file: no backend
or API key is needed. Each assignment has three levels and a PPTX in `slides-advanced/`.

| # | Step | Visible result |
| --- | --- | --- |
| 1 | The telescope is malfunctioning | Request timing and httpResource retry |
| 2 | The ship loses its memory | `effect()` and localStorage |
| 3 | Save power: scan when needed | `@defer` |
| 4 | No jump without coordinates | Resolver |
| ★ | Your galaxy comes to life | Optional orbit reward |
| 5 | Secure the scanner hatch | `canMatch` |
| 6 | Refresh the bridge displays | Explicit OnPush and immutable inputs |
| 7 | Reuse the mission panels | `ng-content` |
| 8 | Decode resource readings | Custom pipe |

Angular 22 already enables OnPush by default: step 6 explains the contract, not an extra speedup.
The scanner guard is a UI feature flag, not backend authorization. Persistence failures are displayed;
stored JSON is validated before restoring it.

Assignments: `exercises-advanced/` · solutions: `solutions-advanced/` ·
restore: `./scripts/use-solution.sh --advanced 07` · final: `./scripts/use-solution.sh --advanced final`.
The existing `advanced-*` git tags preserve the **old** signals-first track, not these new solutions.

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
solutions-advanced/   continuation from main 24, with working snapshots 00 – 08
exercises-advanced/   assignments (three levels) for the advanced track
scripts/              use-solution.sh
src/                  your workspace — src/app starts as the minimal "Hello Angular" app
```

Stuck, or behind? Jump to a solution:

```bash
./scripts/use-solution.sh 06      # src/app = solution of assignment 06
./scripts/use-solution.sh final   # the finished app
```

Your own work is moved to `.workshop-backups/app-<timestamp>-<unique>/app`, outside the test runner's
`src/` scope and ignored by git. Git tags `step-01 … step-24` and `final`
contain the same solutions (`git checkout step-06`).

Return to your own code with one command:

```bash
./scripts/restore-work.sh             # restore the latest backup
./scripts/restore-work.sh --list       # show older backups
./scripts/restore-work.sh app-...      # restore a specific folder from the list
```

Restoring also backs up the current code. Nothing is overwritten or deleted.
Running it again switches back to the code you just left.

## Slides

`slides/build/` holds the generator (`python slides/build/build.py`, needs `python-pptx`).
Content lives in `slides/build/steps.py` (main) and `steps_advanced.py` (advanced); it produces both the slides and the assignment markdown,
with code pulled from the real solutions (new lines in green). Speaker notes contain the *why*.
Code examples include the complete referenced files; long lines wrap and longer examples span
multiple slides. The assignment markdown keeps the original lines for copying.
Each step includes a concept slide before Follow along. Edit the explanations and diagrams in
`slides/build/concepts.py`; the hand-authored property-binding comparison is preserved as the
editable template `slides/build/property-binding-concept.pptx`.
The hand-edited steps 1 and 16 are preserved in `slides/build/starting-project.pptx`
and `slides/build/container-components.pptx`; edit those templates to change their existing slides.
Additional explanations and understanding checks shared by assignments and slides live in
`slides/build/deep_dives.py`.
Mission briefings, metaphors, predictions and visible results live in `slides/build/missions.py`.
Run `python slides/build/build.py --advanced` to rebuild only the continuation.
Code slides are paginated in both tracks rather than cut off.

## Trainers

See [facilitator-guide.md](facilitator-guide.md).
