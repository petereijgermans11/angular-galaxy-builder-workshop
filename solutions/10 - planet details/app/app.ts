import { Component } from '@angular/core';
import { PLANET_EMOJI, Planet } from './core/models/planet.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected title = 'Galaxy Builder';
  protected emoji = PLANET_EMOJI;
  protected selectedPlanet: Planet | undefined;

  protected planets: Planet[] = [
    { id: 1, name: 'Earth', type: 'Terrestrial', climate: 'Temperate', resources: 100, hasLife: true },
    { id: 2, name: 'Mars', type: 'Desert', climate: 'Dry', resources: 50, hasLife: false },
    { id: 3, name: 'Neptune', type: 'Ice', climate: 'Frozen', resources: 75, hasLife: false },
    { id: 4, name: 'Jupiter', type: 'Gas Giant', climate: 'Stormy', resources: 90, hasLife: false },
  ];

  protected removePlanet(id: number): void {
    this.planets = this.planets.filter((planet) => planet.id !== id);
    if (this.selectedPlanet?.id === id) {
      this.selectedPlanet = undefined;
    }
  }

  protected selectPlanet(planet: Planet): void {
    this.selectedPlanet = planet;
  }
}
