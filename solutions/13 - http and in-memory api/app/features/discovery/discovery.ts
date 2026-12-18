import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize, map, switchMap, timer } from 'rxjs';
import { NewPlanet, PLANET_EMOJI, PLANET_TYPES, Planet } from '../../core/models/planet.model';
import { Galaxy } from '../../core/services/galaxy';

const NAMES = ['Kepler-22b', 'Pandora', 'Nexus', 'Zorion', 'Atlantis', 'Vulcan', 'Solaris', 'Hoth'];
const CLIMATES = ['Stormy', 'Frozen', 'Scorching', 'Temperate', 'Toxic', 'Windy'];

function randomItem<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function randomPlanet(): NewPlanet {
  return {
    name: randomItem(NAMES),
    type: randomItem(PLANET_TYPES),
    climate: randomItem(CLIMATES),
    resources: Math.floor(Math.random() * 100) + 1,
    hasLife: Math.random() < 0.2,
  };
}

@Component({
  selector: 'app-discovery',
  templateUrl: './discovery.html',
})
export class Discovery {
  private readonly galaxy = inject(Galaxy);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly emoji = PLANET_EMOJI;
  protected readonly scanning = signal(false);
  protected readonly discoveries = signal<Planet[]>([]);

  protected scan(): void {
    if (this.scanning()) {
      return;
    }
    this.scanning.set(true);

    timer(1500)
      .pipe(
        map(() => randomPlanet()),
        switchMap((planet) => this.galaxy.addPlanet(planet)),
        finalize(() => this.scanning.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((planet) => this.discoveries.update((found) => [planet, ...found]));
  }
}
