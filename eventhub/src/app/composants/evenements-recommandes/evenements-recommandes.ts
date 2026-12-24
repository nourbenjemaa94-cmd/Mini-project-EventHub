import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenement } from '../../modeles/evenement';
import { Evenements } from '../../services/evenements';

@Component({
  selector: 'app-evenements-recommandes',
  imports: [DatePipe, RouterLink],
  templateUrl: './evenements-recommandes.html',
  styleUrl: './evenements-recommandes.css',
})
export class EvenementsRecommandes {
  private readonly evenements = inject(Evenements);

  readonly evenement = input.required<Evenement>();

  // Même club ou même catégorie, encore réservable, trois au maximum.
  protected readonly recommandes = computed(() => {
    const actuel = this.evenement();
    return this.evenements
      .liste()
      .filter(
        (e) =>
          e.id !== actuel.id &&
          (e.club === actuel.club || e.categorie === actuel.categorie) &&
          e.date.getTime() >= Date.now() &&
          e.placesReservees < e.capacite,
      )
      .slice(0, 3);
  });
}
