import { httpResource } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { NewPlanet, PLANET_EMOJI } from '../../core/models/planet.model';
import { Galaxy } from '../../core/services/galaxy';

@Component({
  selector: 'app-import',
  templateUrl: './import.html',
})
export class Import {
  private galaxy = inject(Galaxy);

  protected emoji = PLANET_EMOJI;
  protected imported = signal(false);

  // One line = request + loading + error + value, all as signals.
  protected found = httpResource<NewPlanet[]>(() => 'extra-planets.json');

  protected addAll(): void {
    this.found.value()?.forEach((planet) => this.galaxy.addPlanet(planet));
    this.imported.set(true);
  }
}
