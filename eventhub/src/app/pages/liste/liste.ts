import { Component, inject, signal } from '@angular/core';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { Evenements } from '../../services/evenements';

@Component({
  selector: 'app-liste',
  imports: [CarteEvenement],
  templateUrl: './liste.html',
  styleUrl: './liste.css',
})
export class Liste {
  protected readonly evenements = inject(Evenements).liste;

  // État local à la page : les id des événements favoris.
  protected readonly favoris = signal<number[]>([]);

  protected basculerFavori(id: number): void {
    this.favoris.update((ids) => (ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]));
  }
}
