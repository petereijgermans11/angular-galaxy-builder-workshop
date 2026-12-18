import { Component, inject, signal } from '@angular/core';
import { Planet } from '../../core/models/planet.model';
import { Galaxy } from '../../core/services/galaxy';
import { PlanetDetail } from './planet-detail/planet-detail';
import { PlanetList } from './planet-list/planet-list';

@Component({
  imports: [PlanetDetail, PlanetList],
  selector: 'app-planets',
  templateUrl: './planets.html',
})
export class Planets {
  private readonly galaxy = inject(Galaxy);

  protected readonly planets = this.galaxy.planets;
  protected readonly planetCount = this.galaxy.planetCount;
  protected readonly totalResources = this.galaxy.totalResources;
  protected readonly selectedPlanet = signal<Planet | undefined>(undefined);

  protected onPlanetSelected(planet: Planet): void {
    this.selectedPlanet.set(planet);
  }

  protected onPlanetRemoved(planet: Planet): void {
    this.galaxy.removePlanet(planet.id);
    this.selectedPlanet.set(undefined);
  }
}
