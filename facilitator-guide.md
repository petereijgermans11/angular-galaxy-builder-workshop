Facilitator guide
=================

## Before the workshop
 - Participants install Node.js 22+, the Angular CLI and an editor; run `npm install` and `npm start` once.
 - Keep `solutions/final` running on your own machine as the demo.
 - Test the wifi/npm registry; ask everyone to clone the repo in advance.

## Timing and live-code moments

| Time | Part | Do |
| --- | --- | --- |
| 13:00 | Intro (assignment 0) | Show the final app, explain the goal. Run it. |
| 13:15 | Assignments 1–6 | Live-code 1 and 4 (signals, input). Let them do 2, 3, 5, 6. |
| 13:45 | Assignments 7–8 | Live-code the service and the first `computed`. Draw the signal graph on a whiteboard. |
| 14:25 | Break | |
| 14:35 | Assignments 9–11 | Live-code the routes; let them write the form. |
| 15:10 | Assignments 12–14 | Live-code `timer` + `finalize`; 13/14 are for the fast ones; others use `use-solution.sh 12`. |
| 15:40 | Assignment 15 | Challenge + 2-minute demos. |

## Pitfalls
 - Mutating arrays inside a signal (use `update` with a new array).
 - Forgetting `()` when reading a signal.
 - Forgetting to add a component to `imports`.
 - Route param is a string.
 - Participants falling behind: `./scripts/use-solution.sh NN` (their work is backed up).

## Tags
`step-00 … step-14` and `final` contain the solutions: `git checkout step-07`.

## Validation
Every solution builds and passes `npm test`.
