import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { EventDataService } from '../../core/services/event-data.service';
import { UiCardComponent } from '../../shared/components/ui-card/ui-card.component';
import { FadeInDirective } from '../../shared/directives/fade-in.directive';

@Component({
  selector: 'app-speakers',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgOptimizedImage, UiCardComponent, FadeInDirective],
  templateUrl: './speakers.component.html',
  styleUrl: './speakers.component.scss',
})
export class SpeakersComponent {
  private readonly eventDataService = inject(EventDataService);
  readonly speakers = this.eventDataService.speakers;
}
