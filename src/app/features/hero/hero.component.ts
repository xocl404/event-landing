import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { EventDataService } from '../../core/services/event-data.service';
import { ScrollService } from '../../core/services/scroll.service';
import { UiButtonComponent } from '../../shared/components/ui-button/ui-button.component';
import { FadeInDirective } from '../../shared/directives/fade-in.directive';

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [UiButtonComponent, FadeInDirective],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  private readonly eventDataService = inject(EventDataService);
  private readonly scrollService = inject(ScrollService);

  readonly eventInfo = this.eventDataService.eventInfo;

  scrollToRegistration(): void {
    this.scrollService.scrollTo('registration');
  }

  scrollToProgram(): void {
    this.scrollService.scrollTo('program');
  }
}
