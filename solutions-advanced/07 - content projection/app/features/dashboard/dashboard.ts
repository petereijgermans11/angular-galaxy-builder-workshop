import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { PLANET_EMOJI } from '../../core/models/planet.model';
import { Galaxy } from '../../core/services/galaxy';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  protected galaxy = inject(Galaxy);
  protected emoji = PLANET_EMOJI;
}
