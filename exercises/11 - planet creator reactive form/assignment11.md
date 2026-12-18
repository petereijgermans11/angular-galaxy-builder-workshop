Assignment 11: Planet Creator (Reactive Forms)
==============================================

> ## Design your own planet with a validated reactive form

**Links**:
 - [Reactive forms](https://angular.dev/guide/forms/reactive-forms)
 - [Form validation](https://angular.dev/guide/forms/form-validation)

**Steps**:
 - Generate `features/planet-creator` and add the route `create` (lazy) plus a nav link "✨ Create".
 - Import `ReactiveFormsModule` and inject `NonNullableFormBuilder`.
 - Build the form:

   ```ts
   protected readonly form = this.fb.group({
     name: ['', [Validators.required, Validators.minLength(3)]],
     type: this.fb.control<PlanetType>('Terrestrial'),
     climate: ['Temperate', Validators.required],
     resources: [50, [Validators.required, Validators.min(1), Validators.max(100)]],
     hasLife: [false],
   });
   ```
 - Add `NewPlanet = Omit<Planet, 'id'>` to the model and `addPlanet(planet: NewPlanet)` to the service (still local: generate an id yourself).
 - Template: `<form [formGroup]="form" (ngSubmit)="createPlanet()">` with `formControlName` inputs, a select for the type (`@for` over `PLANET_TYPES`), a checkbox for `hasLife`.
 - Show errors with `@if (form.controls.name.touched && form.controls.name.invalid)` (class `error`).
 - Disable the button while `form.invalid`. After submit show a success message (class `success`) via a signal and `form.reset()`.
 - Write a test: an invalid form doesn't add a planet, a valid one does.

**Result**:
 - You can create a planet and immediately see it on the Planets page and the dashboard.

**Hints**:
 - `form.getRawValue()` returns the typed value of a non-nullable form.
 - `form.markAllAsTouched()` reveals all errors on an invalid submit.

**Bonus**:
 - Add a custom validator that forbids the name "Pluto" (it is not a planet 😉).
 - Show a live preview card of the planet using `form.valueChanges` / `toSignal`.

**Solution**: `solutions/11 - planet creator reactive form`
