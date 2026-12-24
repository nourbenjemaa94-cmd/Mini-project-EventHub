import { Component, inject, signal } from '@angular/core';
import { BarreRecherche } from '../../composants/barre-recherche/barre-recherche';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { Categorie } from '../../modeles/evenement';
import { FiltreEvenements } from '../../pipes/filtre-evenements';
import { CritereTri, TriEvenements } from '../../pipes/tri-evenements';
import { Evenements } from '../../services/evenements';

@Component({
  selector: 'app-liste',
  imports: [BarreRecherche, CarteEvenement, FiltreEvenements, TriEvenements],
  templateUrl: './liste.html',
  styleUrl: './liste.css',
})
export class Liste {
  protected readonly evenements = inject(Evenements).liste;

  // Critères de la barre de recherche.
  protected readonly recherche = signal('');
  protected readonly categorie = signal<Categorie | 'toutes'>('toutes');
  protected readonly tri = signal<CritereTri>('date-asc');

  // État local à la page : les id des événements favoris.
  protected readonly favoris = signal<number[]>([]);

  protected basculerFavori(id: number): void {
    this.favoris.update((ids) => (ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]));
  }
}
