import { AbstractControl, ValidationErrors } from '@angular/forms';

/** Refuse une date passée. Un champ vide est laissé à Validators.required. */
export function dateFuture(control: AbstractControl<string>): ValidationErrors | null {
  if (!control.value) {
    return null;
  }
  return new Date(control.value).getTime() > Date.now() ? null : { dateFuture: true };
}
