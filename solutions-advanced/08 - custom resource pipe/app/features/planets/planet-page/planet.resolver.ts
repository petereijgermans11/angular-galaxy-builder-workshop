import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { Planet } from '../../../core/models/planet.model';
import { Galaxy } from '../../../core/services/galaxy';

export const planetResolver: ResolveFn<Planet> = (route) => {
  const galaxy = inject(Galaxy);
  const router = inject(Router);
  const id = Number(route.paramMap.get('id'));
  const planet = galaxy.planets().find((planet) => planet.id === id);
  return planet ?? new RedirectCommand(router.parseUrl('/planets'));
};
