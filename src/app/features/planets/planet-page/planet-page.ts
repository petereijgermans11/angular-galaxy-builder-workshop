import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Planet } from '../../../core/models/planet.model';
import { Galaxy } from '../../../core/services/galaxy';
import { PlanetDetail } from '../planet-detail/planet-detail';

@Component({
  imports: [PlanetDetail, RouterLink],
  selector: 'app-planet-page',
  templateUrl: './planet-page.html',
})
export class PlanetPage {
  private readonly galaxy = inject(Galaxy);
  private readonly router = inject(Router);

  // Bound to the :id route parameter by withComponentInputBinding()
  readonly id = input.required<string>();

  protected readonly loading = this.galaxy.loading;
  protected readonly planet = computed(() =>
    this.galaxy.planets().find((planet) => planet.id === Number(this.id())),
  );

  protected onRemove(planet: Planet): void {
    this.galaxy.removePlanet(planet.id).subscribe(() => this.router.navigate(['/planets']));
  }
}
