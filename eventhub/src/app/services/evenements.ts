import { Injectable, signal } from '@angular/core';
import { EVENEMENTS_INITIAUX } from '../donnees/evenements';
import { Evenement } from '../modeles/evenement';

@Injectable({ providedIn: 'root' })
export class Evenements {
  // Privé et modifiable ici ; public et en lecture seule pour les composants.
  private readonly _liste = signal<Evenement[]>(EVENEMENTS_INITIAUX);
  readonly liste = this._liste.asReadonly();

  parId(id: number): Evenement | undefined {
    return this._liste().find((e) => e.id === id);
  }

  /** Ajoute un événement et renvoie son identifiant (utile pour naviguer vers son détail). */
  ajouter(donnees: Omit<Evenement, 'id' | 'placesReservees'>): number {
    const id = Math.max(0, ...this._liste().map((e) => e.id)) + 1;
    this._liste.update((liste) => [...liste, { ...donnees, id, placesReservees: 0 }]);
    return id;
  }

  /** variation positive = réservation, négative = annulation. */
  modifierPlaces(id: number, variation: number): void {
    this._liste.update((liste) =>
      liste.map((e) =>
        e.id === id ? { ...e, placesReservees: e.placesReservees + variation } : e,
      ),
    );
  }
}
