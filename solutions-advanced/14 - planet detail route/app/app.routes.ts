import { Routes } from '@angular/router';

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
    title: 'Planet details',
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
    loadComponent: () => import('./features/discovery/discovery').then((m) => m.Discovery),
  },
  { path: '**', redirectTo: 'dashboard' },
];
