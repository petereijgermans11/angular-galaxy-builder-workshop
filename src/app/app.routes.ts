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
    path: 'create',
    title: 'Create planet',
    loadComponent: () =>
      import('./features/planet-creator/planet-creator').then((m) => m.PlanetCreator),
  },
  { path: '**', redirectTo: 'dashboard' },
];
