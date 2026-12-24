import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'evenements' },

  // La route joker accepte tout : elle doit rester la DERNIÈRE.
  {
    path: '**',
    title: 'Page introuvable – EventHub',
    loadComponent: () => import('./pages/introuvable/introuvable').then((m) => m.Introuvable),
  },
];
