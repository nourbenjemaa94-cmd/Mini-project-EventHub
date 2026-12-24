import { Component, computed, inject, input, numberAttribute, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';
import { nomComplet } from '../../validateurs/nom-complet';
import { placesDisponibles } from '../../validateurs/places-disponibles';

@Component({
  selector: 'app-reservation',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css',
})
export class Reservation implements OnInit {
  private readonly evenements = inject(Evenements);
  private readonly reservations = inject(Reservations);
  private readonly session = inject(Session);

  readonly id = input.required({ transform: numberAttribute });

  protected readonly placesMax = 4;
  protected readonly confirmee = signal(false);
  protected readonly evenement = computed(() => this.evenements.parId(this.id()));

  private readonly restantes = computed(() => {
    const e = this.evenement();
    return e ? e.capacite - e.placesReservees : 0;
  });

  // Utile si l'URL est saisie à la main : le bouton « Réserver » masqué ne suffit pas.
  protected readonly reservable = computed(() => {
    const e = this.evenement();
    return (
      e !== undefined &&
      e.date.getTime() >= Date.now() &&
      this.restantes() > 0 &&
      !this.reservations.dejaInscrit(e.id)
    );
  });

  protected readonly formulaire = new FormGroup({
    nom: new FormControl(this.session.utilisateur()?.nom ?? '', {
      nonNullable: true,
      validators: [Validators.required, nomComplet],
    }),
    telephone: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^\d{8}$/)],
    }),
    nbPlaces: new FormControl(1, {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.pattern(/^\d+$/), // refuse 1.5
        Validators.min(1),
        Validators.max(this.placesMax),
      ],
    }),
    reglement: new FormControl(false, {
      nonNullable: true,
      validators: [Validators.requiredTrue],
    }),
  });

  // L'input id n'est pas encore rempli à la création du composant : on attend ngOnInit.
  ngOnInit(): void {
    const { nbPlaces } = this.formulaire.controls;
    nbPlaces.addValidators(placesDisponibles(this.restantes()));
    nbPlaces.updateValueAndValidity();
  }

  protected reserver(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched(); // fait apparaître tous les messages
      return;
    }
    const { telephone, nbPlaces } = this.formulaire.getRawValue();
    this.reservations.reserver(this.id(), { telephone, nbPlaces });
    this.confirmee.set(true);
  }
}
