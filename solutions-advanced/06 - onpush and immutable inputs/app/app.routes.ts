import { Routes } from '@angular/router';
import { planetResolver } from './features/planets/planet-page/planet.resolver';
import { discoveryEnabled } from './features/discovery/discovery.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'dashboard',
    title: 'Dashboard',
    loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard),
  },
  {
    path: 'planets',
    title: 'Planet Explorer',
    loadComponent: () => import('./features/planets/planets').then((m) => m.Planets),
  },
  {
    path: 'planets/:id',
    title: 'Planet',
    resolve: { planet: planetResolver },
    loadComponent: () =>
      import('./features/planets/planet-page/planet-page').then((m) => m.PlanetPage),
  },
  {
    path: 'create',
    title: 'Create planet',
    loadComponent: () =>
      import('./features/planet-creator/planet-creator').then((m) => m.PlanetCreator),
  },
  {
    path: 'discover',
    title: 'Space discovery',
    canMatch: [discoveryEnabled],
    loadComponent: () => import('./features/discovery/discovery').then((m) => m.Discovery),
  },
  {
    path: 'import',
    title: 'Import planets',
    loadComponent: () => import('./features/import/import').then((m) => m.Import),
  },
  { path: '**', redirectTo: 'dashboard' },
];
