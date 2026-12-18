Assignment 0: Setting up
========================

> ## Launch the mission: get the app running and meet the Galaxy Builder theme

**Links**:
 - [Angular CLI](https://angular.dev/tools/cli)
 - [Signals](https://angular.dev/guide/signals)

**Steps**:
 - Run `npm install` and then `npm start`, open [http://localhost:4200](http://localhost:4200).
 - Open `src/app/app.ts` and `src/app/app.html`. Look at the `title` signal.
 - Replace the content of `app.html` with a header and a main area:

   ```html
   <header class="app-header">
     <h1>🌌 {{ title() }}</h1>
   </header>
   <main>
     <p>Mission control online.</p>
   </main>
   ```

   > `title` is a **signal**. You read a signal by calling it: `title()`.
 - Change the title to `Galaxy Builder` and see the browser update.
 - Run `npm test` to check the test runner works.

**Result**:
 - The app shows a purple/cyan neon header on a dark space background.

**Hints**:
 - `src/styles.scss` already contains the whole theme (colors, buttons, cards, grids). You never need to write CSS in this workshop.

**Bonus**:
 - Change the primary color `--primary` in `styles.scss` and see what happens to the buttons.

**Behind?** `./scripts/use-solution.sh --advanced 00`
