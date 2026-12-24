import { ValidatorFn } from '@angular/forms';

/**
 * Fabrique de validateur : reçoit le nombre de places restantes
 * et renvoie une fonction ValidatorFn qui s'en souvient (closure).
 */
export function placesDisponibles(restantes: number): ValidatorFn {
  return (control) => (control.value > restantes ? { placesDisponibles: { restantes } } : null);
}
