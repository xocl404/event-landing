import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UiButtonComponent } from '../../shared/components/ui-button/ui-button.component';

@Component({
  selector: 'app-privacy',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, UiButtonComponent],
  template: `
    <div class="min-h-screen bg-gray-50 py-20">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-3xl sm:text-4xl font-bold text-[var(--text-color)] mb-8">
          Политика конфиденциальности
        </h1>

        <div class="bg-white rounded-2xl shadow-sm p-6 sm:p-8 space-y-6 text-gray-600 leading-relaxed">
          <section>
            <h2 class="text-xl font-semibold text-[var(--text-color)] mb-3">1. Общие положения</h2>
            <p>
              Настоящая политика конфиденциальности описывает порядок сбора, использования
              и защиты персональных данных участников мероприятия. Текст является шаблоном
              и должен быть заменён на актуальный.
            </p>
          </section>

          <section>
            <h2 class="text-xl font-semibold text-[var(--text-color)] mb-3">2. Сбор данных</h2>
            <p>
              Мы собираем только те данные, которые вы предоставляете при регистрации:
              имя, email и номер телефона. Данные используются исключительно для
              организации мероприятия.
            </p>
          </section>

          <section>
            <h2 class="text-xl font-semibold text-[var(--text-color)] mb-3">3. Использование cookies</h2>
            <p>
              Сайт использует файлы cookies для обеспечения корректной работы и улучшения
              пользовательского опыта. Вы можете управлять настройками cookies
              в своём браузере.
            </p>
          </section>
        </div>

        <div class="mt-8">
          <app-ui-button variant="outline" routerLink="/">
            &larr; Вернуться на главную
          </app-ui-button>
        </div>
      </div>
    </div>
  `,
})
export class PrivacyComponent {}
