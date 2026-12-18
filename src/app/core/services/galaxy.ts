import { HttpClient } from '@angular/common/http';
import { Service, computed, inject, signal } from '@angular/core';
import { Observable, finalize, retry, tap } from 'rxjs';
import { NewPlanet, PLANET_TYPES, Planet } from '../models/planet.model';

@Service()
export class Galaxy {
  private readonly http = inject(HttpClient);
  private readonly planetsUrl = 'api/planets';

  private readonly _planets = signal<Planet[]>([]);
  private readonly _loading = signal(false);
  private readonly _error = signal<string | undefined>(undefined);

  readonly planets = this._planets.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();

  readonly planetCount = computed(() => this.planets().length);

  readonly totalResources = computed(() =>
    this.planets().reduce((total, planet) => total + planet.resources, 0),
  );

  readonly livingWorlds = computed(() => this.planets().filter((planet) => planet.hasLife).length);

  readonly typeCount = computed(() => new Set(this.planets().map((planet) => planet.type)).size);

  readonly richestPlanet = computed(() =>
    this.planets().reduce<Planet | undefined>(
      (best, planet) => (!best || planet.resources > best.resources ? planet : best),
      undefined,
    ),
  );

  readonly planetsByType = computed(() =>
    PLANET_TYPES.map((type) => ({
      type,
      count: this.planets().filter((planet) => planet.type === type).length,
    })),
  );

  constructor() {
    this.load();
  }

  load(): void {
    this._loading.set(true);
    this._error.set(undefined);

    this.http
      .get<Planet[]>(this.planetsUrl)
      .pipe(
        retry(1),
        finalize(() => this._loading.set(false)),
      )
      .subscribe({
        next: (planets) => this._planets.set(planets),
        error: () => this._error.set('Could not reach the galaxy. Please try again.'),
      });
  }

  addPlanet(newPlanet: NewPlanet): Observable<Planet> {
    return this.http
      .post<Planet>(this.planetsUrl, newPlanet)
      .pipe(tap((created) => this._planets.update((planets) => [...planets, created])));
  }

  removePlanet(id: number): Observable<void> {
    return this.http
      .delete<void>(`${this.planetsUrl}/${id}`)
      .pipe(tap(() => this._planets.update((planets) => planets.filter((planet) => planet.id !== id))));
  }
}
