import { Component, input, output } from '@angular/core';
import { PLANET_EMOJI, Planet } from '../../../core/models/planet.model';

@Component({
  selector: 'app-planet-detail',
  templateUrl: './planet-detail.html',
})
export class PlanetDetail {
  readonly planet = input.required<Planet>();
  readonly remove = output<void>();
  protected readonly emoji = PLANET_EMOJI;
}
