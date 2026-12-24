import { Routes } from '@angular/router';
import { Liste } from './pages/liste/liste';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'evenements' },

  // Seule page chargée directement.
  { path: 'evenements', title: 'Événements – EventHub', component: Liste },

  // Toutes les autres pages sont chargées à la demande (lazy loading).
  {
    path: 'evenements/:id',
    title: 'Détail – EventHub',
    loadComponent: () => import('./pages/detail/detail').then((m) => m.Detail),
  },

  // La route joker accepte tout : elle doit rester la DERNIÈRE.
  {
    path: '**',
    title: 'Page introuvable – EventHub',
    loadComponent: () => import('./pages/introuvable/introuvable').then((m) => m.Introuvable),
  },
];
