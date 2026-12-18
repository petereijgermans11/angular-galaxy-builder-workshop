import { InMemoryDbService } from 'angular-in-memory-web-api';
import { Planet } from '../models/planet.model';

export class InMemoryData implements InMemoryDbService {
  createDb(): { planets: Planet[] } {
    const planets: Planet[] = [
      { id: 1, name: 'Earth', type: 'Terrestrial', climate: 'Temperate', resources: 100, hasLife: true },
      { id: 2, name: 'Mars', type: 'Desert', climate: 'Dry', resources: 50, hasLife: false },
      { id: 3, name: 'Neptune', type: 'Ice', climate: 'Frozen', resources: 75, hasLife: false },
      { id: 4, name: 'Jupiter', type: 'Gas Giant', climate: 'Stormy', resources: 90, hasLife: false },
      { id: 5, name: 'Saturn', type: 'Gas Giant', climate: 'Windy', resources: 80, hasLife: false },
      { id: 6, name: 'Europa', type: 'Ice', climate: 'Frozen', resources: 60, hasLife: true },
      { id: 7, name: 'Venus', type: 'Terrestrial', climate: 'Toxic', resources: 40, hasLife: false },
      { id: 8, name: 'Tatooine', type: 'Desert', climate: 'Scorching', resources: 30, hasLife: true },
    ];
    return { planets };
  }
}
