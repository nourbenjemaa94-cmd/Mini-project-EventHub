import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { organisateurGuard } from './guards/organisateur-guard';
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
  {
    path: 'connexion',
    title: 'Connexion – EventHub',
    loadComponent: () => import('./pages/connexion/connexion').then((m) => m.Connexion),
  },
  {
    path: 'evenements/:id/reserver',
    title: 'Réserver – EventHub',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/reservation/reservation').then((m) => m.Reservation),
  },
  {
    path: 'mes-reservations',
    title: 'Mes réservations – EventHub',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/mes-reservations/mes-reservations').then((m) => m.MesReservations),
  },
  {
    path: 'organisateur/nouveau',
    title: 'Nouvel événement – EventHub',
    canActivate: [authGuard, organisateurGuard],
    loadComponent: () =>
      import('./pages/nouvel-evenement/nouvel-evenement').then((m) => m.NouvelEvenement),
  },
  {
    path: 'inscription',
    title: 'Inscription – EventHub',
    loadComponent: () => import('./pages/inscription/inscription').then((m) => m.Inscription),
  },

  // La route joker accepte tout : elle doit rester la DERNIÈRE.
  {
    path: '**',
    title: 'Page introuvable – EventHub',
    loadComponent: () => import('./pages/introuvable/introuvable').then((m) => m.Introuvable),
  },
];
