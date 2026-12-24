import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Evenements } from './evenements';
import { Session } from './session';

const CLE = 'eventhub.reservations';

@Injectable({ providedIn: 'root' })
export class Reservations {
  private readonly session = inject(Session);
  private readonly evenements = inject(Evenements);

  // Contient les réservations de TOUS les utilisateurs : reste privé.
  private readonly _liste = signal<Reservation[]>(this.charger());

  // S'exécute une première fois, puis à chaque changement du signal lu.
  private readonly sauvegarde = effect(() =>
    localStorage.setItem(CLE, JSON.stringify(this._liste())),
  );

  /** Réservations de l'utilisateur connecté uniquement. */
  readonly mesReservations = computed(() => {
    const email = this.session.utilisateur()?.email;
    return this._liste().filter((r) => r.email === email);
  });

  readonly nombre = computed(() => this.mesReservations().length);

  private charger(): Reservation[] {
    // JSON transforme les dates en texte : on reconstruit de vrais objets Date.
    const reservations: Reservation[] = JSON.parse(localStorage.getItem(CLE) ?? '[]');
    return reservations.map((r) => ({ ...r, dateReservation: new Date(r.dateReservation) }));
  }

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
