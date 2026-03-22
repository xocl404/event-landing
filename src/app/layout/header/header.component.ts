import { ChangeDetectionStrategy, Component, inject, signal, PLATFORM_ID, AfterViewInit, OnDestroy } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { EventDataService } from '../../core/services/event-data.service';
import { ScrollService } from '../../core/services/scroll.service';
@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements AfterViewInit, OnDestroy {
  private readonly eventDataService = inject(EventDataService);
  private readonly scrollService = inject(ScrollService);
  private readonly platformId = inject(PLATFORM_ID);

  readonly navLinks = this.eventDataService.navLinks;
  readonly eventTitle = this.eventDataService.eventInfo;
  readonly mobileMenuOpen = signal(false);
  readonly scrolled = signal(false);

  private scrollHandler: (() => void) | null = null;

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.scrollHandler = () => {
      this.scrolled.set(window.scrollY > 50);
    };
    window.addEventListener('scroll', this.scrollHandler, { passive: true });
  }

  ngOnDestroy(): void {
    if (this.scrollHandler && isPlatformBrowser(this.platformId)) {
      window.removeEventListener('scroll', this.scrollHandler);
    }
  }

  navigateTo(fragment: string): void {
    this.scrollService.scrollTo(fragment);
    this.mobileMenuOpen.set(false);
  }

  toggleMenu(): void {
    this.mobileMenuOpen.update(v => !v);
  }
}
