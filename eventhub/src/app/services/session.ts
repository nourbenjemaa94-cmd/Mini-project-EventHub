import { computed, Injectable, signal } from '@angular/core';
import { COMPTES_DEMO } from '../donnees/comptes';
import { Utilisateur } from '../modeles/utilisateur';

/** Authentification SIMULÉE côté client : ce n'est pas une sécurité réelle. */
@Injectable({ providedIn: 'root' })
export class Session {
  private readonly _utilisateur = signal<Utilisateur | null>(null);
  readonly utilisateur = this._utilisateur.asReadonly();

  readonly estConnecte = computed(() => this._utilisateur() !== null);
  readonly role = computed(() => this._utilisateur()?.role ?? null);
  readonly estOrganisateur = computed(() => this.role() === 'organisateur');

  /** Renvoie true si les identifiants sont corrects, false sinon. */
  connecter(email: string, motDePasse: string): boolean {
    const compte = COMPTES_DEMO.find(
      (c) => c.email === email.trim().toLowerCase() && c.motDePasse === motDePasse,
    );
    if (!compte) {
      return false;
    }
    // On ne garde pas le mot de passe dans l'état partagé.
    this._utilisateur.set({ email: compte.email, nom: compte.nom, role: compte.role });
    return true;
  }

  deconnecter(): void {
    this._utilisateur.set(null);
  }
}
