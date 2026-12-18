import { NewPlanet, PLANET_TYPES } from './models/planet.model';

const NAMES = ['Kepler-22b', 'Pandora', 'Nexus', 'Zorion', 'Atlantis', 'Vulcan', 'Solaris', 'Hoth'];
const CLIMATES = ['Stormy', 'Frozen', 'Scorching', 'Temperate', 'Toxic', 'Windy'];

function randomItem<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export function randomPlanet(): NewPlanet {
  return {
    name: randomItem(NAMES),
    type: randomItem(PLANET_TYPES),
    climate: randomItem(CLIMATES),
    resources: Math.floor(Math.random() * 100) + 1,
    hasLife: Math.random() < 0.2,
  };
}
