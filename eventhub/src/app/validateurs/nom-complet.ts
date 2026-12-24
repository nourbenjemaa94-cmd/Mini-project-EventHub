import { AbstractControl, ValidationErrors } from '@angular/forms';

/** Exige au moins deux mots. Renvoie null si la valeur est valide. */
export function nomComplet(control: AbstractControl<string>): ValidationErrors | null {
  const mots = control.value.trim().split(/\s+/);
  return mots.length >= 2 ? null : { nomComplet: true };
}
