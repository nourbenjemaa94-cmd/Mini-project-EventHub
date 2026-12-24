import { effect, Injectable, signal } from '@angular/core';
import { EVENEMENTS_INITIAUX } from '../donnees/evenements';
import { Evenement } from '../modeles/evenement';

const CLE = 'eventhub.evenements';

@Injectable({ providedIn: 'root' })
export class Evenements {
  // Privé et modifiable ici ; public et en lecture seule pour les composants.
  private readonly _liste = signal<Evenement[]>(this.charger());
  readonly liste = this._liste.asReadonly();

  // S'exécute une première fois, puis à chaque changement du signal lu.
  private readonly sauvegarde = effect(() =>
    localStorage.setItem(CLE, JSON.stringify(this._liste())),
  );

  private charger(): Evenement[] {
    const texte = localStorage.getItem(CLE);
    if (!texte) {
      return EVENEMENTS_INITIAUX;
    }
    // JSON transforme les dates en texte : on reconstruit de vrais objets Date.
    const evenements: Evenement[] = JSON.parse(texte);
    return evenements.map((e) => ({ ...e, date: new Date(e.date) }));
  }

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
