import { DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';

@Component({
  selector: 'app-mes-reservations',
  imports: [DatePipe, RouterLink],
  templateUrl: './mes-reservations.html',
  styleUrl: './mes-reservations.css',
})
export class MesReservations {
  private readonly evenements = inject(Evenements);
  private readonly reservations = inject(Reservations);

  // Associe chaque réservation à son événement pour afficher le titre et la date.
  protected readonly lignes = computed(() =>
    this.reservations.mesReservations().map((reservation) => ({
      reservation,
      evenement: this.evenements.parId(reservation.evenementId),
    })),
  );

  protected annuler(id: number): void {
    this.reservations.annuler(id);
  }
}
