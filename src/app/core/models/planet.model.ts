export type PlanetType = 'Terrestrial' | 'Gas Giant' | 'Ice' | 'Desert';

export interface Planet {
  id: number;
  name: string;
  type: PlanetType;
  climate: string;
  resources: number;
  hasLife: boolean;
}

export const PLANET_TYPES: PlanetType[] = ['Terrestrial', 'Gas Giant', 'Ice', 'Desert'];

export const PLANET_EMOJI: Record<PlanetType, string> = {
  Terrestrial: '🌍',
  'Gas Giant': '🪐',
  Ice: '🧊',
  Desert: '🏜️',
};

export type NewPlanet = Omit<Planet, 'id'>;
