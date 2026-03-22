import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { EventDataService } from '../../core/services/event-data.service';
import { ScrollService } from '../../core/services/scroll.service';

@Component({
  selector: 'app-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  private readonly eventDataService = inject(EventDataService);
  private readonly scrollService = inject(ScrollService);

  readonly eventInfo = this.eventDataService.eventInfo;
  readonly navLinks = this.eventDataService.navLinks;
  readonly socialLinks = this.eventDataService.socialLinks;

  protected readonly currentYear = new Date().getFullYear();

  scrollToTop(): void {
    this.scrollService.scrollToTop();
  }

  navigateTo(fragment: string): void {
    this.scrollService.scrollTo(fragment);
  }
}
