import { Component, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Session } from '../../services/session';

@Component({
  selector: 'app-connexion',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './connexion.html',
  styleUrl: './connexion.css',
})
export class Connexion {
  private readonly session = inject(Session);
  private readonly router = inject(Router);

  // Rempli par le Router depuis ?retour=... (undefined si absent)
  readonly retour = input<string>();

  protected readonly echec = signal(false);

  protected readonly formulaire = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    motDePasse: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  protected seConnecter(): void {
    this.echec.set(false); // efface le message de la tentative précédente
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched(); // fait apparaître tous les messages
      return;
    }
    const { email, motDePasse } = this.formulaire.getRawValue();
    if (this.session.connecter(email, motDePasse)) {
      this.router.navigateByUrl(this.retour() ?? '/evenements');
    } else {
      this.echec.set(true);
    }
  }
}
