import { Component, inject, signal } from '@angular/core';
import { FormField, FormRoot, form, max, min, minLength, required, validate } from '@angular/forms/signals';
import { NewPlanet, PLANET_TYPES } from '../../core/models/planet.model';
import { Galaxy } from '../../core/services/galaxy';

const emptyPlanet = (): NewPlanet => ({
  name: '',
  type: 'Terrestrial',
  climate: 'Temperate',
  resources: 50,
  hasLife: false,
});

@Component({
  imports: [FormField, FormRoot],
  selector: 'app-planet-creator',
  templateUrl: './planet-creator.html',
})
export class PlanetCreator {
  private galaxy = inject(Galaxy);

  protected planetTypes = PLANET_TYPES;
  protected createdPlanet = signal<string | undefined>(undefined);

  // The model is just a signal. The form wraps it.
  protected model = signal<NewPlanet>(emptyPlanet());

  protected planetForm = form(
    this.model,
    (path) => {
      required(path.name, { message: 'A planet needs a name!' });
      minLength(path.name, 3, { message: 'The name needs at least 3 characters.' });
      // Custom validator: return an error object when invalid, nothing when valid.
      validate(path.name, ({ value }) =>
        value().trim().toLowerCase() === 'pluto'
          ? { kind: 'notAPlanet', message: 'Pluto is a dwarf planet. Pick another name!' }
          : undefined,
      );
      required(path.climate, { message: 'Describe the climate.' });
      min(path.resources, 1, { message: 'Resources must be at least 1.' });
      max(path.resources, 100, { message: 'Resources can be at most 100.' });
    },
    {
      submission: {
        action: async () => {
          const planet = this.model();
          this.galaxy.addPlanet(planet);
          this.createdPlanet.set(planet.name);
          this.planetForm().reset(emptyPlanet());
        },
      },
    },
  );
}
