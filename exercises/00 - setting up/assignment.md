# Assignment 0: Setup

Captain, your space station needs a working control console. Check that everything
works before the repair mission starts.

## Checklist

1. Node.js 22+ (`node -v`) and an editor (WebStorm or VS Code).
2. `npm install`
3. `npm start` and open http://localhost:4200 - you see "Hello Angular 👋".
4. `npm test` runs.

## How the workshop works

Every assignment has three levels:

| Level | What | Goal |
| --- | --- | --- |
| 1. Follow along | The trainer codes, you type the same | It works |
| 2. Try it yourself | A small change on your own | You understand it |
| 3. Challenge | Finished early? Extend it | You can use it |

Every assignment has `exercises/NN - name/assignment.md`, a slide deck `slides/NN - name.pptx`
and a reference solution `solutions/NN - name/`.
Each repair starts with a mission problem and metaphor, then ends with a prediction
to test. Optional mission rewards make discoveries glow and planets orbit.

## Stuck or behind?

```bash
./scripts/use-solution.sh 07      # src/app = solution of assignment 07
./scripts/use-solution.sh final   # the finished app
```

Your own work is moved to `.workshop-backups/app-<timestamp>-<unique>/app`, outside `src/`.
Run `./scripts/restore-work.sh` to continue with your own code.
Use `./scripts/restore-work.sh --list` to choose an older backup.

## Why do signals come so late?

On purpose. First you build something visible with the simplest tools (properties, `@for`, events). In
assignment 11 you hit a real problem - a change that does not show up - and Signals are the fix.
One concept at a time.
