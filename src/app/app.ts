import { Component, OnInit, signal } from '@angular/core';
import { Planet } from './core/models/planet.model';
import { PlanetDetail } from './features/planets/planet-detail/planet-detail';
import { PlanetList } from './features/planets/planet-list/planet-list';

@Component({
  imports: [PlanetDetail, PlanetList],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App implements OnInit {
  protected readonly title = signal('Galaxy Builder');
  protected readonly planets = signal<Planet[]>([]);
  protected readonly selectedPlanet = signal<Planet | undefined>(undefined);

  ngOnInit(): void {
    this.planets.set([
      { id: 1, name: 'Earth', type: 'Terrestrial', climate: 'Temperate', resources: 100, hasLife: true },
      { id: 2, name: 'Mars', type: 'Desert', climate: 'Dry', resources: 50, hasLife: false },
      { id: 3, name: 'Neptune', type: 'Ice', climate: 'Frozen', resources: 75, hasLife: false },
      { id: 4, name: 'Jupiter', type: 'Gas Giant', climate: 'Stormy', resources: 90, hasLife: false },
    ]);
  }

  protected onPlanetSelected(planet: Planet): void {
    this.selectedPlanet.set(planet);
  }
}
