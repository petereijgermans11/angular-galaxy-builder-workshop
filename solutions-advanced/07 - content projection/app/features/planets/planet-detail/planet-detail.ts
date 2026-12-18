import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { PLANET_EMOJI, Planet } from '../../../core/models/planet.model';
import { MissionPanel } from '../../../shared/mission-panel/mission-panel';

@Component({
  imports: [MissionPanel],
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-planet-detail',
  templateUrl: './planet-detail.html',
})
export class PlanetDetail {
  readonly planet = input.required<Planet>();
  protected emoji = PLANET_EMOJI;
}
