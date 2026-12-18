import { Component, computed, signal } from '@angular/core';
import { PLANET_EMOJI, PLANET_TYPES, NewPlanet, Planet, PlanetType } from '../../core/models/planet.model';
import { randomPlanet } from '../../core/planet-generator';
import { PlanetCreator } from '../planet-creator/planet-creator';
import { PlanetCard } from './planet-card/planet-card';
import { PlanetDetail } from './planet-detail/planet-detail';

@Component({
  imports: [PlanetCard, PlanetDetail, PlanetCreator],
  selector: 'app-planets',
  templateUrl: './planets.html',
})
export class Planets {
  protected emoji = PLANET_EMOJI;
  protected planetTypes = PLANET_TYPES;

  protected planets = signal<Planet[]>([
    { id: 1, name: 'Earth', type: 'Terrestrial', climate: 'Temperate', resources: 100, hasLife: true },
    { id: 2, name: 'Mars', type: 'Desert', climate: 'Dry', resources: 50, hasLife: false },
    { id: 3, name: 'Neptune', type: 'Ice', climate: 'Frozen', resources: 75, hasLife: false },
    { id: 4, name: 'Jupiter', type: 'Gas Giant', climate: 'Stormy', resources: 90, hasLife: false },
  ]);
  protected selectedPlanet = signal<Planet | undefined>(undefined);

  protected planetCount = computed(() => this.planets().length);
  protected totalResources = computed(() =>
    this.planets().reduce((total, planet) => total + planet.resources, 0),
  );
  protected livingWorlds = computed(() => this.planets().filter((planet) => planet.hasLife).length);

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
    this.planets.update((planets) => planets.filter((planet) => planet.id !== id));
    if (this.selectedPlanet()?.id === id) {
      this.selectedPlanet.set(undefined);
    }
  }

  protected selectPlanet(planet: Planet): void {
    this.selectedPlanet.set(planet);
  }

  protected addPlanet(newPlanet: NewPlanet): void {
    this.planets.update((planets) => {
      const nextId = Math.max(0, ...planets.map((planet) => planet.id)) + 1;
      return [...planets, { id: nextId, ...newPlanet }];
    });
  }

  protected discoverLater(): void {
    setTimeout(() => this.addPlanet(randomPlanet()), 1500);
  }
}
