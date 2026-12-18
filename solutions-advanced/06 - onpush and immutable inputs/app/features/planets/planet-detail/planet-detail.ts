import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { PLANET_EMOJI, Planet } from '../../../core/models/planet.model';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-planet-detail',
  templateUrl: './planet-detail.html',
})
export class PlanetDetail {
  readonly planet = input.required<Planet>();
  protected emoji = PLANET_EMOJI;
}
