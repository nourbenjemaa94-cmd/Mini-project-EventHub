import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Session } from '../services/session';

/** Réserve la route aux organisateurs, sinon renvoie vers la liste. */
export const organisateurGuard: CanActivateFn = () => {
  if (inject(Session).estOrganisateur()) {
    return true;
  }
  return inject(Router).createUrlTree(['/evenements']);
};
