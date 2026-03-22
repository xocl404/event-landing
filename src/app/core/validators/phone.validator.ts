import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function phoneValidator(): ValidatorFn {
  const PHONE_REGEX = /^\+?[0-9\s\-()]{7,18}$/;

  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;

    const valid = PHONE_REGEX.test(control.value);
    return valid ? null : { invalidPhone: { value: control.value } };
  };
}
