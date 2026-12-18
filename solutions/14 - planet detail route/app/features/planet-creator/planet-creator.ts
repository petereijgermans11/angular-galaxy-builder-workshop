import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NewPlanet, PLANET_TYPES, PlanetType } from '../../core/models/planet.model';
import { Galaxy } from '../../core/services/galaxy';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-planet-creator',
  templateUrl: './planet-creator.html',
})
export class PlanetCreator {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly galaxy = inject(Galaxy);

  protected readonly planetTypes = PLANET_TYPES;
  protected readonly createdPlanet = signal<string | undefined>(undefined);

  protected readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    type: this.fb.control<PlanetType>('Terrestrial'),
    climate: ['Temperate', Validators.required],
    resources: [50, [Validators.required, Validators.min(1), Validators.max(100)]],
    hasLife: [false],
  });

  protected createPlanet(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const planet: NewPlanet = this.form.getRawValue();
    this.galaxy.addPlanet(planet).subscribe((created) => {
      this.createdPlanet.set(created.name);
      this.form.reset();
    });
  }
}
