import { DOCUMENT } from '@angular/common';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class ScrollService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);

  scrollTo(elementId: string): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const element = this.document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  scrollToTop(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.document.defaultView?.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
