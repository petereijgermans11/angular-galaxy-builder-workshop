import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Galaxy } from '../../../core/services/galaxy';
import { PlanetDetail } from '../planet-detail/planet-detail';

@Component({
  imports: [PlanetDetail, RouterLink],
  selector: 'app-planet-page',
  templateUrl: './planet-page.html',
})
export class PlanetPage {
  private readonly galaxy = inject(Galaxy);

  // Filled from the :id in the URL by withComponentInputBinding()
  readonly id = input.required<string>();

  protected readonly planet = computed(() =>
    this.galaxy.planets().find((planet) => planet.id === Number(this.id())),
  );
}
