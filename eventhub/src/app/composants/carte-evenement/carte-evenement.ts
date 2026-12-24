import { DatePipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenement } from '../../modeles/evenement';
import { BadgeCategorie } from '../badge-categorie/badge-categorie';

@Component({
  selector: 'app-carte-evenement',
  imports: [DatePipe, RouterLink, BadgeCategorie],
  templateUrl: './carte-evenement.html',
  styleUrl: './carte-evenement.css',
})
export class CarteEvenement {
  // Entrées : parent -> enfant
  readonly evenement = input.required<Evenement>();
  readonly favori = input(false);

  // Sortie : enfant -> parent (on envoie l'id de l'événement)
  readonly basculerFavori = output<number>();

  protected readonly termine = computed(() => this.evenement().date.getTime() < Date.now());
}
