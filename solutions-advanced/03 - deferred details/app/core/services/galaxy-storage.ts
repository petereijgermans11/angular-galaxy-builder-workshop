import { Service, signal } from '@angular/core';
import { PLANET_TYPES, Planet } from '../models/planet.model';

const KEY = 'galaxy-builder-v1';

function isPlanet(value: unknown): value is Planet {
  if (typeof value !== 'object' || value === null) return false;
  return 'id' in value && Number.isSafeInteger(value.id) && Number(value.id) > 0
    && 'name' in value && typeof value.name === 'string'
    && 'type' in value && PLANET_TYPES.some((type) => type === value.type)
    && 'climate' in value && typeof value.climate === 'string'
    && 'resources' in value && typeof value.resources === 'number' && Number.isFinite(value.resources)
    && 'hasLife' in value && typeof value.hasLife === 'boolean';
}

@Service()
export class GalaxyStorage {
  readonly error = signal<string | undefined>(undefined);

  read(): Planet[] | undefined {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === null) return undefined;
      const value: unknown = JSON.parse(saved);
      if (!Array.isArray(value) || !value.every(isPlanet)
        || new Set(value.map((planet) => planet.id)).size !== value.length) {
        throw new Error('Invalid saved galaxy');
      }
      return value;
    } catch {
      this.error.set('Your saved galaxy could not be read. The starter planets are shown instead.');
      return undefined;
    }
  }

  write(planets: Planet[]): void {
    try {
      localStorage.setItem(KEY, JSON.stringify(planets));
    } catch {
      this.error.set('Your galaxy could not be saved. Changes will be lost on refresh.');
    }
  }
}
