"""Additional explanations shared by the assignments and slides."""

MAIN = {
    7: {
        "title": "How does Angular track a list?",
        "paragraphs": [
            "`@for` creates a view for each planet. `track planet.id` gives Angular a stable "
            "identity for each item, so it can associate existing views with planets after "
            "insertion, removal or reordering rather than treating every item as new.",
            "Choose a unique, stable id; an array index can identify a different planet after "
            "the list changes. `@empty` renders only when the iterable has no items. "
            "Static values can be initialized directly as class properties; `ngOnInit` "
            "is a lifecycle hook, not a requirement for declaring an array.",
        ],
        "slide": [
            "`@for` renders one view per planet.",
            "`track planet.id` connects a stable identity to its view.",
            "Use unique ids when items can be removed or reordered.",
            "`@empty` handles an iterable with no items.",
        ],
        "checks": ["Explain why a stable planet id is better than an array position when removing items."],
    },
    8: {
        "title": "TypeScript vs runtime validation",
        "paragraphs": [
            "`Planet` describes the expected properties and types of a planet. "
            "`Planet[]` lets TypeScript check the array and provides editor completion. "
            "`PlanetType` narrows the allowed type values; an optional property can be absent.",
            "**TypeScript interface = compile-time checking.** An interface is erased at "
            "runtime. **`JSON.parse()` = parsing, not validation:** it parses JSON syntax "
            "but does not validate the resulting value against the `Planet` shape.",
            "In a real Angular application, an API response is not guaranteed to match "
            "`Planet` just because the response has that TypeScript type. When its structure "
            "must be guaranteed, validate external data at runtime, for example with a "
            "Zod or Ajv schema, and handle invalid responses explicitly. These libraries "
            "are examples, not required dependencies for this step.",
        ],
        "slide": [
            "TypeScript interface: compile-time checks, not runtime validation.",
            "`JSON.parse()`: parses JSON, but does not validate its shape.",
            "Zod / Ajv: validate external data against a schema at runtime.",
            "Angular API: validate responses when their structure must be guaranteed.",
        ],
        "checks": ["Explain why neither a TypeScript interface nor `JSON.parse()` "
                   "validates the shape of an API response."],
    },
    10: {
        "title": "Why use an @if alias?",
        "paragraphs": [
            "Before selection, `selectedPlanet` can be `undefined`. The detail template "
            "must only read a planet when one is available. `@if (selectedPlanet; as planet)` "
            "both controls rendering and assigns the selected value to a local alias.",
            "Inside the block, Angular's template checker knows that `planet` is present. "
            "Use `planet.name` there instead of forcing a non-null assertion. "
            "In the next step the state becomes a signal, so the condition reads "
            "`@if (selectedPlanet(); as planet)`.",
        ],
        "slide": [
            "No selection means `selectedPlanet` can be undefined.",
            "`@if (selectedPlanet; as planet)` shows details only when present.",
            "Inside the block `planet` is narrowed to the selected value.",
            "After step 11, read the signal with `selectedPlanet()`.",
        ],
        "checks": ["Explain why the alias is safe inside the `@if` block but not outside it."],
    },
    11: {
        "title": "Signals and lifecycle hooks",
        "paragraphs": [
            "A signal stores a current value. Read it with `()`, replace it with `set()` "
            "or derive a replacement with `update()`. When the template reads a signal, "
            "Angular tracks that dependency and can schedule a view update when it changes.",
            "Returning a new array from `update()` changes the reference. Mutating the "
            "existing array and returning that same reference does not normally notify "
            "signal consumers. Signals do not replace lifecycle hooks: `ngOnInit` and "
            "other hooks still have uses, but a static initial value can be declared "
            "directly without `ngOnInit`.",
        ],
        "slide": [
            "Read with `planets()`; write with `set()` or `update()`.",
            "A template read makes the signal a tracked dependency.",
            "Return a new array instead of mutating the existing value.",
            "Signals do not replace Angular lifecycle hooks.",
        ],
        "checks": ["Explain why returning the same mutated array may not notify signal consumers."],
    },
    14: {
        "title": "Parent and child: inputs",
        "paragraphs": [
            "A parent places a child component in its template and binds data with "
            "`[planet]=\"planet\"`. The child declares `input.required<Planet>()` and "
            "reads the input signal as `planet()`. Import the standalone child in the "
            "parent's component `imports` so the template can use its selector.",
            "The parent owns the list and decides which card is rendered. The child "
            "should not mutate its input object: the parent or other children may share "
            "the same reference. If a child needs a change, report an event to the parent; "
            "the next step introduces outputs.",
        ],
        "slide": [
            "Parent binds data with `[planet]=\"planet\"`.",
            "Child declares `input.required<Planet>()` and reads `planet()`.",
            "Import the standalone child in its parent's `imports`.",
            "Parent owns the data; avoid mutating child inputs.",
        ],
        "checks": ["Identify which component owns the planet list and which component displays one planet."],
    },
    15: {
        "title": "Parent and child: outputs",
        "paragraphs": [
            "An output is a custom event from the child. In this solution, "
            "`PlanetCard` declares `selected = output<Planet>()` and "
            "`removed = output<Planet>()`. The card emits a planet; the parent "
            "receives it as `$event` and passes `$event.id` to `removePlanet`.",
            "This keeps the card reusable: it reports what happened but does not "
            "modify the parent's array. The parent can also coordinate siblings, "
            "for example by selecting a planet and passing it to a detail component.",
        ],
        "slide": [
            "Parent sends a planet down through the input.",
            "Card emits a `Planet` through its custom output.",
            "Parent receives it as `$event`; use `$event.id` to remove.",
            "Parent updates state and coordinates other children.",
        ],
        "checks": ["Trace a Remove click from the card output to the parent method."],
    },
    16: {
        "title": "Why a container and presentational children?",
        "paragraphs": [
            "`App` provides the application shell. `Planets` holds the list, filter and "
            "selection logic at this stage; `PlanetCard` displays a planet and reports "
            "actions. `PlanetDetail` displays the selected planet when the container "
            "chooses to render it.",
            "Grouping related files by feature keeps the code that changes together "
            "easy to find. Separating state ownership from display makes components "
            "easier to reuse and test. In step 19 shared galaxy state moves into a "
            "service; the tree can evolve as the app grows.",
        ],
        "slide": [
            "`App` is the shell; `Planets` coordinates the feature.",
            "Card and detail display data passed by the container.",
            "The container decides when to render the selected detail.",
            "Feature grouping and clear ownership support reuse and tests.",
        ],
        "checks": ["Trace a selection from a card through `Planets` to the detail component."],
    },
    17: {
        "title": "How does a Reactive Form work?",
        "paragraphs": [
            "A `FormGroup` collects named controls, their current values and their "
            "validation state. `ReactiveFormsModule` supplies template directives such "
            "as `[formGroup]` and `formControlName`; the form and validators are "
            "defined in the component class.",
            "`NonNullableFormBuilder` creates non-nullable controls that reset to "
            "their initial values. `.value` excludes disabled controls for an enabled "
            "group; `getRawValue()` includes them. This solution marks controls touched "
            "and stops submission when invalid, then emits the valid planet.",
            "A submit button in a form triggers form submission and also supports Enter. "
            "Use `type=\"button\"` for a button that should not submit. Show useful "
            "validation feedback near the relevant field.",
        ],
        "slide": [
            "`FormGroup` gathers named controls, values and validation state.",
            "`ReactiveFormsModule` supplies the template directives.",
            "Non-nullable controls reset to their initial values.",
            "`getRawValue()` includes disabled controls; validate before emitting.",
        ],
        "checks": ["Explain why `getRawValue()` and `.value` can differ when a control is disabled."],
    },
    18: {
        "title": "Reactive Forms or Signal Forms?",
        "paragraphs": [
            "Reactive Forms uses a `FormGroup` and controls defined in TypeScript. "
            "Signal Forms uses a writable model signal and a field tree created with "
            "`form()`. Both approaches can validate input and provide field state; "
            "choose based on project requirements and existing code.",
            "Here `FormField` connects template inputs to the field tree and model. "
            "The schema attaches `required`, `minLength`, `min` and `max` to model "
            "paths; `touched()` and `errors()` support feedback. `FormRoot` and the "
            "configured submission action handle this workshop's submit flow.",
            "When editing existing data, use a separate model copy if unsaved changes "
            "must not modify an object owned elsewhere. A shallow spread only copies "
            "the top level; nested objects may need their own copies.",
        ],
        "slide": [
            "Reactive Forms: `FormGroup` and `formControlName`.",
            "Signal Forms: model signal, field tree and `[formField]`.",
            "Both support validation and field state.",
            "Here `FormRoot` connects the form to the submission action.",
        ],
        "checks": ["Explain which object is the source of form values in each approach."],
    },
    19: {
        "title": "How does @Service() work?",
        "paragraphs": [
            "A service is a TypeScript class for state or behavior that does not belong to one view. "
            "The `@Service()` decorator marks `Galaxy` for Angular's dependency injection (DI) "
            "and automatically provides it in the root injector by default. Angular creates it "
            "when requested; `inject(Galaxy)` asks the current injector for an instance.",
            "In this workshop, `Planets` and `PlanetCreator` normally receive the same root "
            "instance, so both see the same planet signal. This is not an unconditional "
            "singleton: a provider in a child injector can supply a different instance. "
            "Refreshing the browser starts a new application and does not persist the state.",
            "`Galaxy` keeps `_planets` private and exposes `planets` via `asReadonly()`. "
            "Call `addPlanet()` or `removePlanet()` to change state. Avoid `new Galaxy()` "
            "in components: that bypasses DI and creates a separate instance. In older Angular "
            "examples you may see `@Injectable({ providedIn: 'root' })` instead.",
            "**Writable example:** if `planets` were public and writable, "
            "`galaxy.planets.set([])` would clear the list from any component, even if "
            "the service declared the property `readonly`.",
            "**Why not expose a writable signal?** Any component could call "
            "`galaxy.planets.set([])` and replace the shared list directly, bypassing "
            "`addPlanet()` and `removePlanet()` and any rules they enforce, such as assigning "
            "a unique id. This makes changes harder to trace and shared state less predictable.",
            "**What does `asReadonly()` protect?** Components can read `galaxy.planets()` "
            "but cannot call `.set()` or `.update()` on the exposed signal. They request "
            "changes through the service methods. This is API encapsulation, not deep "
            "immutability or a security boundary: do not mutate the returned array or "
            "planet objects directly.",
        ],
        "slide": [
            "`@Service()` marks Galaxy for DI and provides it in root by default.",
            "`inject(Galaxy)` requests the instance; Angular creates it when needed.",
            "Same root instance shares state; a child provider can override it.",
            "Expose readonly state; update it through service methods.",
        ],
        "checks": [
            "Add a planet in the creator; confirm it appears in the planets list.",
            "Why should a component call `addPlanet()` instead of `planets.set()`?",
            "Explain why `new Galaxy()` would not share the injected state.",
            "Refresh the browser: why is this not persistent yet?",
        ],
    },
    21: {
        "title": "When signals and when RxJS?",
        "paragraphs": [
            "**Signal: current state.** Use `signal()` for a value the UI needs now, "
            "such as `scanning()` or `discoveries()`. Use `computed()` for derived state. "
            "A signal always has a current value and Angular tracks template reads.",
            "**RxJS Observable: values over time.** Use it when you need to compose "
            "asynchronous work or events: HTTP requests, timers, websockets, cancellation, "
            "debouncing or retries. An Observable may emit zero, one or many values and "
            "can complete or error. `HttpClient` Observables are cold: the request starts "
            "on subscription; not every Observable is cold.",
            "**Together, not either/or.** Here `timer(1500)` emits once, `map` creates "
            "a planet, and `subscribe` updates the `Galaxy` and `discoveries` signals. "
            "`finalize` clears the spinner on completion, error or unsubscribe; "
            "`takeUntilDestroyed(this.destroyRef)` also cleans up on navigation. "
            "The timer completes by itself, but lifecycle cleanup handles leaving early.",
            "For interop, `toSignal()` subscribes to an Observable and exposes its latest "
            "value as a signal; choose an initial value or handle `undefined`. It cleans up "
            "with its injection context by default. `toObservable()` exposes a signal to "
            "RxJS; its effect-based emissions reflect stabilized signal state, not "
            "necessarily every intermediate write. These helpers need an injection context "
            "unless an injector is supplied.",
        ],
        "slide": [
            "Signal: current UI state, e.g. `scanning()` and `discoveries()`.",
            "RxJS: compose async events, cancellation, debounce or retry.",
            "Here: timer → map → subscribe → update signals.",
            "Interop: `toSignal()` / `toObservable()`; handle lifecycle and errors.",
        ],
        "checks": [
            "Start a scan: the spinner shows immediately and the planet appears after 1.5 seconds.",
            "Navigate away during a scan: the subscription is cleaned up and no planet is added later.",
            "Identify one current value and one asynchronous operation in `Discovery`.",
        ],
    },
    22: {
        "title": "What does a custom validator return?",
        "paragraphs": [
            "Signal Forms `validate()` attaches a business rule to a schema path. "
            "In this exercise a prohibited name returns an error object with a `kind` "
            "and message; a valid name returns `undefined`. The field exposes errors "
            "through its field state, so the template can show feedback.",
            "Do not confuse this API with a Reactive Forms `ValidatorFn`, which returns "
            "a validation-errors object or `null`. Test both valid and invalid names, "
            "including any boundaries or case handling required by the rule.",
        ],
        "slide": [
            "`validate()` applies a rule to a Signal Forms field.",
            "Invalid: return an error with `kind` and message.",
            "Valid: return `undefined`.",
            "Reactive Forms `ValidatorFn` uses `null` for valid instead.",
        ],
        "checks": ["Explain the different valid return values for Signal Forms and Reactive Forms validators."],
    },
    20: {
        "title": "How does navigation render a page?",
        "paragraphs": [
            "`provideRouter(routes)` installs the route configuration. Each route maps "
            "a URL path to a component; `loadComponent` loads that standalone page "
            "when the route is activated. `<router-outlet>` is the placeholder where "
            "the router displays the matched page.",
            "`routerLink` navigates through Angular's router. A default redirect with "
            "`pathMatch: 'full'` matches the empty URL exactly; a final `**` route "
            "handles unmatched paths. Routes are matched in order, so put the wildcard "
            "after specific routes. Root-provided galaxy state remains available as "
            "routed components are replaced.",
        ],
        "slide": [
            "`provideRouter(routes)` registers routes.",
            "`routerLink` changes URL; `router-outlet` shows the page.",
            "`loadComponent` defers loading a routed component.",
            "Put specific routes before the `**` fallback.",
        ],
        "checks": ["Explain why the wildcard route belongs after the specific routes."],
    },
    23: {
        "title": "How does :id reach a page?",
        "paragraphs": [
            "The route `planets/:id` matches a URL such as `/planets/2`. With "
            "`withComponentInputBinding()`, the router can bind the `id` route "
            "parameter to the page's matching input. URL parameters are strings, "
            "so the page converts the value before comparing it with numeric ids.",
            "The route can match even when no planet with that id exists. "
            "Handle that case in the page instead of assuming every URL identifies "
            "a valid planet; the advanced resolver step demonstrates a redirect.",
        ],
        "slide": [
            "`/planets/2` matches `planets/:id`.",
            "Router input binding supplies the matching `id` input.",
            "The parameter is a string; planet ids are numbers.",
            "A matched URL may still refer to an unknown planet.",
        ],
        "checks": ["Explain why a valid route can still display a planet-not-found message."],
    },
    24: {
        "title": "httpResource or HttpClient?",
        "paragraphs": [
            "`httpResource` exposes an HTTP read through resource signals such as "
            "`isLoading()`, `error()` and `value()`. It uses Angular's HTTP "
            "infrastructure and starts its request eagerly; unlike `HttpClient`, "
            "it does not require a manual subscription. Always render loading and "
            "error states instead of interpreting them as an empty successful result.",
            "The request function can read signals: changes to its tracked dependencies "
            "can trigger a new request. `reload()` requests a refresh. This workshop "
            "uses a static URL and bundled JSON. For mutations such as POST or PUT, "
            "prefer `HttpClient`; it also fits explicit RxJS pipelines and error handling.",
            "The `NewPlanet[]` generic is a TypeScript expectation, not runtime "
            "validation of JSON. Validate external data separately where needed.",
        ],
        "slide": [
            "`httpResource`: reactive read with loading, error and value.",
            "A static URL has no reactive request dependencies.",
            "`reload()` refreshes; changed request signals can reload.",
            "Use `HttpClient` for mutations or explicit RxJS pipelines.",
        ],
        "checks": ["Explain why a failed request should not be displayed as a successful empty list."],
    },
}

REFERENCES = {
    7: [("Control flow", "https://angular.dev/guide/templates/control-flow")],
    8: [("TypeScript object types", "https://www.typescriptlang.org/docs/handbook/2/objects.html"),
        ("Zod", "https://zod.dev/"), ("Ajv", "https://ajv.js.org/")],
    10: [("Control flow", "https://angular.dev/guide/templates/control-flow")],
    11: [("Signals", "https://angular.dev/guide/signals"),
         ("Component lifecycle", "https://angular.dev/guide/components/lifecycle")],
    14: [("Component inputs", "https://angular.dev/guide/components/inputs")],
    15: [("Component outputs", "https://angular.dev/guide/components/outputs")],
    16: [("Angular style guide", "https://angular.dev/style-guide")],
    17: [("Reactive Forms", "https://angular.dev/guide/forms/reactive-forms")],
    18: [("Signal Forms", "https://angular.dev/guide/forms/signals/overview")],
    19: [("Services and DI", "https://angular.dev/guide/di/creating-and-using-services"),
         ("Service decorator", "https://angular.dev/api/core/Service")],
    20: [("Routing", "https://angular.dev/guide/routing")],
    21: [("RxJS interoperability", "https://angular.dev/ecosystem/rxjs-interop"),
         ("RxJS Observables", "https://rxjs.dev/guide/observable")],
    22: [("Signal Forms validation", "https://angular.dev/guide/forms/signals/validation")],
    23: [("Reading route state", "https://angular.dev/guide/routing/read-route-state")],
    24: [("httpResource", "https://angular.dev/guide/http/http-resource")],
}
