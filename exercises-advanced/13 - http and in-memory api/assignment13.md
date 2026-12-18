Assignment 13: HTTP and an in-memory API
========================================

> ## Swap the hard-coded planets for a (fake) backend with `HttpClient`

**Links**:
 - [HttpClient](https://angular.dev/guide/http)
 - [angular-in-memory-web-api](https://github.com/angular/in-memory-web-api)
 - See also `stub-server.md`

**Steps**:
 - The package is already installed. Create `core/services/in-memory-data.ts` (see `stub-server.md`) with your planets.
 - In `app.config.ts` add `provideHttpClient()` and the in-memory backend:

   ```ts
   importProvidersFrom(HttpClientInMemoryWebApiModule.forRoot(InMemoryData, { delay: 400 }))
   ```
 - In `Galaxy` inject `HttpClient`, start with an empty `_planets` and add `loading` and `error` signals.
 - `load()` (called in the constructor): `http.get<Planet[]>('api/planets')` with `retry(1)` and `finalize`.
 - `addPlanet` → `http.post` and `removePlanet` → `http.delete`; both return an `Observable` and update the signal in `tap`.
 - Update callers: `subscribe()` to `addPlanet`/`removePlanet` (Creator, Discovery: use `switchMap`, Planets).
 - Show `Loading the galaxy...` and the error text in `Planets` (`@if (galaxy.loading())`).
 - Update the tests to use `provideHttpClientTesting()` / the in-memory backend.

   > The in-memory API intercepts HTTP calls in the browser: no server needed, but your code is exactly like production code.

**Result**:
 - The planets load after a short delay with a loading message; create/discover/remove persist while the app runs.

**Hints**:
 - Network tab shows nothing: the calls are intercepted. Use `delay` to feel the latency.
 - Stuck? `./scripts/use-solution.sh 12` and start again.

**Bonus**:
 - Make the URL fail (`api/planetz`) and check the error message and retry.

**Solution**: `solutions/13 - http and in-memory api`
