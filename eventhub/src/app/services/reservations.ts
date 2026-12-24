import { computed, inject, Injectable, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Evenements } from './evenements';
import { Session } from './session';

@Injectable({ providedIn: 'root' })
export class Reservations {
  private readonly session = inject(Session);
  private readonly evenements = inject(Evenements);

  // Contient les réservations de TOUS les utilisateurs : reste privé.
  private readonly _liste = signal<Reservation[]>([]);

  /** Réservations de l'utilisateur connecté uniquement. */
  readonly mesReservations = computed(() => {
    const email = this.session.utilisateur()?.email;
    return this._liste().filter((r) => r.email === email);
  });

  readonly nombre = computed(() => this.mesReservations().length);

  dejaInscrit(evenementId: number): boolean {
    return this.mesReservations().some((r) => r.evenementId === evenementId);
  }

  /** Les règles de saisie (places restantes, téléphone…) sont vérifiées par le formulaire. */
  reserver(evenementId: number, donnees: Pick<Reservation, 'telephone' | 'nbPlaces'>): void {
    const email = this.session.utilisateur()?.email;
    if (!email) {
      return;
    }
    const id = Math.max(0, ...this._liste().map((r) => r.id)) + 1;
    this._liste.update((liste) => [
      ...liste,
      { ...donnees, id, evenementId, email, dateReservation: new Date() },
    ]);
    this.evenements.modifierPlaces(evenementId, donnees.nbPlaces);
  }

  annuler(id: number): void {
    const reservation = this.mesReservations().find((r) => r.id === id);
    if (!reservation) {
      return;
    }
    this._liste.update((liste) => liste.filter((r) => r.id !== id));
    this.evenements.modifierPlaces(reservation.evenementId, -reservation.nbPlaces);
  }
}
