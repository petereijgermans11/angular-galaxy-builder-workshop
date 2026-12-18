import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Planet } from '../../../core/models/planet.model';
import { PlanetDetail } from '../planet-detail/planet-detail';

@Component({
  imports: [PlanetDetail, RouterLink],
  selector: 'app-planet-page',
  templateUrl: './planet-page.html',
})
export class PlanetPage {
  // Resolved route data is bound to this input before the page is displayed.
  readonly planet = input.required<Planet>();
}
