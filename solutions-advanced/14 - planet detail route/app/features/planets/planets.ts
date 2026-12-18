import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PLANET_TYPES, Planet, PlanetType } from '../../core/models/planet.model';
import { Galaxy } from '../../core/services/galaxy';
import { PlanetDetail } from './planet-detail/planet-detail';
import { PlanetList } from './planet-list/planet-list';

@Component({
  imports: [PlanetDetail, PlanetList, RouterLink],
  selector: 'app-planets',
  templateUrl: './planets.html',
})
export class Planets {
  private readonly galaxy = inject(Galaxy);

  protected readonly planetTypes = PLANET_TYPES;
  protected readonly planetCount = this.galaxy.planetCount;
  protected readonly totalResources = this.galaxy.totalResources;
  protected readonly loading = this.galaxy.loading;
  protected readonly error = this.galaxy.error;

  protected readonly searchTerm = signal('');
  protected readonly typeFilter = signal<PlanetType | 'All'>('All');
  protected readonly selectedPlanet = signal<Planet | undefined>(undefined);

  protected readonly filteredPlanets = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const type = this.typeFilter();
    return this.galaxy
      .planets()
      .filter((planet) => type === 'All' || planet.type === type)
      .filter((planet) => planet.name.toLowerCase().includes(term));
  });

  protected onSearch(event: Event): void {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }

  protected onTypeChange(event: Event): void {
    this.typeFilter.set((event.target as HTMLSelectElement).value as PlanetType | 'All');
  }

  protected onPlanetSelected(planet: Planet): void {
    this.selectedPlanet.set(planet);
  }

  protected onPlanetRemoved(planet: Planet): void {
    this.galaxy.removePlanet(planet.id).subscribe(() => this.selectedPlanet.set(undefined));
  }

  protected reload(): void {
    this.galaxy.load();
  }
}
