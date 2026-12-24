import { DatePipe } from '@angular/common';
import { Component, computed, inject, input, numberAttribute } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BadgeCategorie } from '../../composants/badge-categorie/badge-categorie';
import { EvenementsRecommandes } from '../../composants/evenements-recommandes/evenements-recommandes';
import { EtatPlaces } from '../../pipes/etat-places';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';

@Component({
  selector: 'app-detail',
  imports: [DatePipe, RouterLink, BadgeCategorie, EtatPlaces, EvenementsRecommandes],
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class Detail {
  private readonly evenements = inject(Evenements);
  private readonly reservations = inject(Reservations);

  // Rempli par le Router (même nom que « :id »). L'URL donne du texte : on le convertit en nombre.
  readonly id = input.required({ transform: numberAttribute });

  protected readonly evenement = computed(() => this.evenements.parId(this.id()));
  protected readonly dejaInscrit = computed(() => this.reservations.dejaInscrit(this.id()));

  protected readonly restantes = computed(() => {
    const e = this.evenement();
    return e ? e.capacite - e.placesReservees : 0;
  });
  protected readonly termine = computed(() => {
    const e = this.evenement();
    return e ? e.date.getTime() < Date.now() : false;
  });
  protected readonly remplissage = computed(() => {
    const e = this.evenement();
    return e ? Math.round((e.placesReservees / e.capacite) * 100) : 0;
  });
}
