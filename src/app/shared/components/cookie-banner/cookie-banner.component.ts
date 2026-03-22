import { ChangeDetectionStrategy, Component, inject, OnInit, signal, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CookieService } from '../../../core/services/cookie.service';
import { UiButtonComponent } from '../ui-button/ui-button.component';

const COOKIE_CONSENT_KEY = 'cookie_consent';

@Component({
  selector: 'app-cookie-banner',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [UiButtonComponent, RouterLink],
  template: `
    @if (visible()) {
      <div class="cookie-banner">
        <div class="cookie-banner__content">
          <p class="cookie-banner__text">
            Мы используем файлы cookies для улучшения работы сайта.
            Продолжая использование, вы соглашаетесь с
            <a routerLink="/privacy" class="cookie-banner__link">политикой конфиденциальности</a>.
          </p>
          <div class="cookie-banner__actions">
            <app-ui-button variant="primary" size="sm" (btnClick)="accept()">
              Принять
            </app-ui-button>
            <app-ui-button variant="outline" size="sm" (btnClick)="decline()">
              Отклонить
            </app-ui-button>
          </div>
        </div>
      </div>
    }
  `,
  styles: `
    .cookie-banner {
      @apply fixed bottom-0 left-0 right-0 z-50
             bg-white border-t border-gray-200 shadow-2xl
             p-4 sm:p-6;

      &__content {
        @apply max-w-7xl mx-auto flex flex-col sm:flex-row
               items-center justify-between gap-4;
      }

      &__text {
        @apply text-sm text-gray-600 leading-relaxed;
      }

      &__link {
        @apply text-[var(--primary-color)] underline
               hover:text-[var(--secondary-color)]
               transition-colors duration-200;
      }

      &__actions {
        @apply flex gap-3 shrink-0;
      }
    }
  `,
})
export class CookieBannerComponent implements OnInit {
  private readonly cookieService = inject(CookieService);
  private readonly platformId = inject(PLATFORM_ID);

  readonly visible = signal(false);

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId) && !this.cookieService.has(COOKIE_CONSENT_KEY)) {
      this.visible.set(true);
    }
  }

  accept(): void {
    this.cookieService.set(COOKIE_CONSENT_KEY, 'accepted', { expires: 365 });
    this.visible.set(false);
  }

  decline(): void {
    this.cookieService.set(COOKIE_CONSENT_KEY, 'declined', { expires: 30 });
    this.visible.set(false);
  }
}
