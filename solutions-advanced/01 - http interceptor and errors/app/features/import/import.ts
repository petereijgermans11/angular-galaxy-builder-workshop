import { HttpClient } from '@angular/common/http';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';
import { NewPlanet, PLANET_EMOJI } from '../../core/models/planet.model';
import { Galaxy } from '../../core/services/galaxy';

@Component({
  selector: 'app-import',
  templateUrl: './import.html',
})
export class Import {
  private galaxy = inject(Galaxy);
  private http = inject(HttpClient);
  private destroyRef = inject(DestroyRef);

  protected emoji = PLANET_EMOJI;
  protected imported = signal(false);

  protected planets = signal<NewPlanet[]>([]);
  protected loading = signal(false);
  protected error = signal<string | undefined>(undefined);

  constructor() {
    this.load();
  }

  protected load(): void {
    if (this.loading()) return;
    this.loading.set(true);
    this.error.set(undefined);
    this.http.get<NewPlanet[]>('extra-planets.json')
      .pipe(
        finalize(() => this.loading.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (planets) => this.planets.set(planets),
        error: () => this.error.set('Could not load the planets. Please try again.'),
      });
  }

  protected addAll(): void {
    if (this.imported() || this.loading() || this.error()) return;
    this.planets().forEach((planet) => this.galaxy.addPlanet(planet));
    this.imported.set(true);
  }
}
