import { Component, input, output } from '@angular/core';
import { PLANET_EMOJI, Planet } from '../../../core/models/planet.model';

@Component({
  selector: 'app-planet-list',
  templateUrl: './planet-list.html',
})
export class PlanetList {
  readonly planets = input.required<Planet[]>();
  readonly selectedPlanet = input<Planet | undefined>();
  readonly planetSelected = output<Planet>();

  protected readonly emoji = PLANET_EMOJI;
}
