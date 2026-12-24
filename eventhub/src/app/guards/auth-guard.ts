import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Session } from '../services/session';

/** Laisse passer un utilisateur connecté, sinon redirige vers /connexion?retour=<page demandée>. */
export const authGuard: CanActivateFn = (route, state) => {
  if (inject(Session).estConnecte()) {
    return true;
  }
  return inject(Router).createUrlTree(['/connexion'], { queryParams: { retour: state.url } });
};
