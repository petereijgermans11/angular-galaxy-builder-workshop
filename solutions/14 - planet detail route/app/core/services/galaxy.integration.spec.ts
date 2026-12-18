import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { importProvidersFrom } from '@angular/core';
import { HttpClientInMemoryWebApiModule } from 'angular-in-memory-web-api';
import { firstValueFrom } from 'rxjs';
import { Galaxy } from './galaxy';
import { InMemoryData } from './in-memory-data';

describe('Galaxy with the in-memory api', () => {
  it('loads, adds and removes planets', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        importProvidersFrom(HttpClientInMemoryWebApiModule.forRoot(InMemoryData, { delay: 0 })),
      ],
    });
    const galaxy = TestBed.inject(Galaxy);

    await vi.waitFor(() => expect(galaxy.planetCount()).toBe(8));

    const created = await firstValueFrom(
      galaxy.addPlanet({ name: 'Zorion', type: 'Ice', climate: 'Frozen', resources: 10, hasLife: false }),
    );
    expect(created.id).toBe(9);
    expect(galaxy.planetCount()).toBe(9);

    await firstValueFrom(galaxy.removePlanet(created.id));
    expect(galaxy.planetCount()).toBe(8);
  });
});
