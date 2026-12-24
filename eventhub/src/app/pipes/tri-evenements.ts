import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

export type CritereTri = 'date-asc' | 'date-desc' | 'places';

@Pipe({ name: 'triEvenements' })
export class TriEvenements implements PipeTransform {
  transform(evenements: Evenement[], critere: CritereTri): Evenement[] {
    // sort() modifie le tableau sur place : on trie donc une COPIE.
    return [...evenements].sort((a, b) => {
      switch (critere) {
        case 'date-asc':
          return a.date.getTime() - b.date.getTime();
        case 'date-desc':
          return b.date.getTime() - a.date.getTime();
        case 'places':
          // Le plus de places restantes d'abord.
          return b.capacite - b.placesReservees - (a.capacite - a.placesReservees);
      }
    });
  }
}
