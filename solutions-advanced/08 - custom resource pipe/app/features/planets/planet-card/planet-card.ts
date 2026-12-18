import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PLANET_EMOJI, Planet } from '../../../core/models/planet.model';
import { ResourceLevelPipe } from '../../../shared/resource-level.pipe';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ResourceLevelPipe],
  selector: 'app-planet-card',
  templateUrl: './planet-card.html',
})
export class PlanetCard {
  readonly planet = input.required<Planet>();
  readonly selected = output<Planet>();
  readonly removed = output<Planet>();
  protected emoji = PLANET_EMOJI;
}
