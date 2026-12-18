import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize, map, timer } from 'rxjs';
import { NewPlanet, PLANET_EMOJI } from '../../core/models/planet.model';
import { randomPlanet } from '../../core/planet-generator';
import { Galaxy } from '../../core/services/galaxy';
import { MissionPanel } from '../../shared/mission-panel/mission-panel';

@Component({
  imports: [MissionPanel],
  selector: 'app-discovery',
  templateUrl: './discovery.html',
})
export class Discovery {
  private galaxy = inject(Galaxy);
  private destroyRef = inject(DestroyRef);

  protected emoji = PLANET_EMOJI;
  protected scanning = signal(false);
  protected discoveries = signal<NewPlanet[]>([]);

  protected scan(): void {
    if (this.scanning()) {
      return;
    }
    this.scanning.set(true);

    // timer() pretends to be a slow request that emits once after 1.5 seconds.
    timer(1500)
      .pipe(
        map(() => randomPlanet()),
        finalize(() => this.scanning.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((planet) => {
        this.galaxy.addPlanet(planet);
        this.discoveries.update((found) => [planet, ...found]);
      });
  }
}
