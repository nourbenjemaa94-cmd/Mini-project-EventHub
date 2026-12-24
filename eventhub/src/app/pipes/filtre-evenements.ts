import { Pipe, PipeTransform } from '@angular/core';
import { Categorie, Evenement } from '../modeles/evenement';

@Pipe({ name: 'filtreEvenements' })
export class FiltreEvenements implements PipeTransform {
  transform(
    evenements: Evenement[],
    recherche: string,
    categorie: Categorie | 'toutes',
  ): Evenement[] {
    const texte = recherche.trim().toLowerCase();
    // filter() renvoie un NOUVEAU tableau : l'original n'est pas modifié.
    return evenements.filter(
      (e) =>
        (categorie === 'toutes' || e.categorie === categorie) &&
        (e.titre.toLowerCase().includes(texte) || e.club.toLowerCase().includes(texte)),
    );
  }
}
