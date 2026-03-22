import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { EventDataService } from '../../core/services/event-data.service';
import { emailValidator } from '../../core/validators/email.validator';
import { phoneValidator } from '../../core/validators/phone.validator';
import { UiInputComponent } from '../../shared/components/ui-input/ui-input.component';
import { UiButtonComponent } from '../../shared/components/ui-button/ui-button.component';
import { FadeInDirective } from '../../shared/directives/fade-in.directive';
import { RegistrationSuccessComponent } from './registration-success.component';
import { FormStatus } from '../../core/types/event.types';

@Component({
  selector: 'app-registration',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    UiInputComponent,
    UiButtonComponent,
    FadeInDirective,
    RegistrationSuccessComponent,
  ],
  templateUrl: './registration.component.html',
  styleUrl: './registration.component.scss',
})
export class RegistrationComponent {
  private readonly fb = inject(FormBuilder);
  private readonly eventDataService = inject(EventDataService);

  readonly eventInfo = this.eventDataService.eventInfo;
  readonly formStatus = signal<FormStatus>('idle');

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, emailValidator()]],
    phone: ['', [Validators.required, phoneValidator()]],
  });

  getErrorMessage(field: 'name' | 'email' | 'phone'): string {
    const control = this.form.controls[field];
    if (!control.errors || !control.touched) return '';

    if (control.errors['required']) return 'Обязательное поле';
    if (control.errors['minlength']) return `Минимум ${control.errors['minlength'].requiredLength} символа`;
    if (control.errors['invalidEmail']) return 'Введите корректный email';
    if (control.errors['invalidPhone']) return 'Введите корректный номер телефона';

    return 'Некорректное значение';
  }

  isFieldInvalid(field: 'name' | 'email' | 'phone'): boolean {
    const control = this.form.controls[field];
    return control.invalid && control.touched;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.formStatus.set('loading');

    setTimeout(() => {
      console.log('Registration data:', this.form.getRawValue());
      this.formStatus.set('success');
      this.form.reset();
    }, 1500);
  }

  resetForm(): void {
    this.formStatus.set('idle');
  }
}
