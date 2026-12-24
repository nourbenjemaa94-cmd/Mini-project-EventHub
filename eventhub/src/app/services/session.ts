import { computed, Injectable, signal } from '@angular/core';
import { COMPTES_DEMO } from '../donnees/comptes';
import { Compte, Utilisateur } from '../modeles/utilisateur';

/** Authentification SIMULÉE côté client : ce n'est pas une sécurité réelle. */
@Injectable({ providedIn: 'root' })
export class Session {
  // Contient les mots de passe : reste privé, sans version en lecture seule.
  private readonly comptes = signal<Compte[]>(COMPTES_DEMO);

  private readonly _utilisateur = signal<Utilisateur | null>(null);
  readonly utilisateur = this._utilisateur.asReadonly();

  readonly estConnecte = computed(() => this._utilisateur() !== null);
  readonly role = computed(() => this._utilisateur()?.role ?? null);
  readonly estOrganisateur = computed(() => this.role() === 'organisateur');

  /** Renvoie true si les identifiants sont corrects, false sinon. */
  connecter(email: string, motDePasse: string): boolean {
    const compte = this.comptes().find(
      (c) => c.email === email.trim().toLowerCase() && c.motDePasse === motDePasse,
    );
    if (!compte) {
      return false;
    }
    // On ne garde pas le mot de passe dans l'état partagé.
    this._utilisateur.set({ email: compte.email, nom: compte.nom, role: compte.role });
    return true;
  }

  /** Crée un compte étudiant puis le connecte. Renvoie false si l'e-mail est déjà utilisé. */
  inscrire(nom: string, email: string, motDePasse: string): boolean {
    const adresse = email.trim().toLowerCase();
    if (this.comptes().some((c) => c.email === adresse)) {
      return false;
    }
    // Le rôle est imposé : personne ne peut s'inscrire lui-même comme organisateur.
    this.comptes.update((comptes) => [
      ...comptes,
      { nom: nom.trim(), email: adresse, motDePasse, role: 'etudiant' },
    ]);
    return this.connecter(adresse, motDePasse);
  }

  deconnecter(): void {
    this._utilisateur.set(null);
  }
}
