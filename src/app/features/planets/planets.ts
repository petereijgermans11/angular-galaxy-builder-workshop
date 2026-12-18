import { Component, computed, inject, signal } from '@angular/core';
import { PLANET_EMOJI, PLANET_TYPES, Planet, PlanetType } from '../../core/models/planet.model';
import { randomPlanet } from '../../core/planet-generator';
import { Galaxy } from '../../core/services/galaxy';
import { PlanetCreator } from '../planet-creator/planet-creator';
import { PlanetCard } from './planet-card/planet-card';
import { PlanetDetail } from './planet-detail/planet-detail';

@Component({
  imports: [PlanetCard, PlanetDetail, PlanetCreator],
  selector: 'app-planets',
  templateUrl: './planets.html',
})
export class Planets {
  private galaxy = inject(Galaxy);

  protected emoji = PLANET_EMOJI;
  protected planetTypes = PLANET_TYPES;

  protected planets = this.galaxy.planets;
  protected planetCount = this.galaxy.planetCount;
  protected totalResources = this.galaxy.totalResources;
  protected livingWorlds = this.galaxy.livingWorlds;

  protected selectedPlanet = signal<Planet | undefined>(undefined);

  protected searchTerm = signal('');
  protected typeFilter = signal<PlanetType | 'All'>('All');

  protected filteredPlanets = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const type = this.typeFilter();
    return this.planets()
      .filter((planet) => type === 'All' || planet.type === type)
      .filter((planet) => planet.name.toLowerCase().includes(term));
  });

  protected onSearch(event: Event): void {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  protected onTypeChange(event: Event): void {
    this.typeFilter.set((event.target as HTMLSelectElement).value as PlanetType | 'All');
  }

  protected removePlanet(id: number): void {
    this.galaxy.removePlanet(id);
    if (this.selectedPlanet()?.id === id) {
      this.selectedPlanet.set(undefined);
    }
  }

  protected selectPlanet(planet: Planet): void {
    this.selectedPlanet.set(planet);
  }

  protected discoverLater(): void {
    setTimeout(() => this.galaxy.addPlanet(randomPlanet()), 1500);
  }
}
