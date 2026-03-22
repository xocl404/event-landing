import { ChangeDetectionStrategy, Component, output } from '@angular/core';
import { UiButtonComponent } from '../../shared/components/ui-button/ui-button.component';

@Component({
  selector: 'app-registration-success',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [UiButtonComponent],
  template: `
    <div class="success">
      <div class="success__icon">
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
          <polyline points="22 4 12 14.01 9 11.01"/>
        </svg>
      </div>
      <h3 class="success__title">Вы зарегистрированы!</h3>
      <p class="success__text">
        Мы отправим подтверждение на вашу почту.
        Спасибо за регистрацию!
      </p>
      <app-ui-button variant="outline" (btnClick)="reset.emit()">
        Зарегистрировать ещё
      </app-ui-button>
    </div>
  `,
  styles: `
    .success {
      @apply text-center py-8;

      &__icon {
        @apply w-20 h-20 mx-auto mb-6
               bg-green-50 text-green-500
               rounded-full flex items-center justify-center;
      }

      &__title {
        @apply text-2xl font-bold text-gray-900 mb-3;
      }

      &__text {
        @apply text-gray-600 mb-6 leading-relaxed;
      }
    }
  `,
})
export class RegistrationSuccessComponent {
  readonly reset = output<void>();
}
