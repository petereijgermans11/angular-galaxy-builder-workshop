In-memory API
=============

```bash
npm install --save-dev angular-in-memory-web-api   # already done in this repo
```

`src/app/core/services/in-memory-data.ts`:

```ts
import { InMemoryDbService } from 'angular-in-memory-web-api';
import { Planet } from '../models/planet.model';

export class InMemoryData implements InMemoryDbService {
  createDb() {
    const planets: Planet[] = [
      { id: 1, name: 'Earth', type: 'Terrestrial', climate: 'Temperate', resources: 100, hasLife: true },
      // ... more planets
    ];
    return { planets };
  }
}
```

Supported calls: `GET api/planets`, `GET api/planets/1`, `POST api/planets`, `PUT api/planets/1`, `DELETE api/planets/1`.
A POST without an id gets the next free id.

Data resets when you refresh the browser.
