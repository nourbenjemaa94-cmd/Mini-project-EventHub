import { Component, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Categorie } from '../../modeles/evenement';
import { CritereTri } from '../../pipes/tri-evenements';

@Component({
  selector: 'app-barre-recherche',
  imports: [FormsModule],
  templateUrl: './barre-recherche.html',
  styleUrl: './barre-recherche.css',
})
export class BarreRecherche {
  // model() = une entrée ET une sortie : le parent peut écrire [(recherche)]="..."
  readonly recherche = model('');
  readonly categorie = model<Categorie | 'toutes'>('toutes');
  readonly tri = model<CritereTri>('date-asc');
}
