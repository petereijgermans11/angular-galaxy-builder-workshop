import { Component, inject } from '@angular/core';
import { PLANET_EMOJI } from '../../core/models/planet.model';
import { Galaxy } from '../../core/services/galaxy';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  protected readonly galaxy = inject(Galaxy);
  protected readonly emoji = PLANET_EMOJI;
}
