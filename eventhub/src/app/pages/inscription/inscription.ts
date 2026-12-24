import { Component, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Session } from '../../services/session';
import { nomComplet } from '../../validateurs/nom-complet';

@Component({
  selector: 'app-inscription',
  imports: [ReactiveFormsModule],
  templateUrl: './inscription.html',
  styleUrl: './inscription.css',
})
export class Inscription {
  private readonly session = inject(Session);
  private readonly router = inject(Router);

  // Rempli par le Router depuis ?retour=... (undefined si absent)
  readonly retour = input<string>();

  protected readonly emailDejaUtilise = signal(false);

  protected readonly formulaire = new FormGroup({
    nom: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, nomComplet],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    motDePasse: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(8)],
    }),
  });

  protected sInscrire(): void {
    this.emailDejaUtilise.set(false); // efface le message de la tentative précédente
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched(); // fait apparaître tous les messages
      return;
    }
    const { nom, email, motDePasse } = this.formulaire.getRawValue();
    if (this.session.inscrire(nom, email, motDePasse)) {
      this.router.navigateByUrl(this.retour() ?? '/evenements');
    } else {
      this.emailDejaUtilise.set(true);
    }
  }
}
