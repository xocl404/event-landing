import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { EventDataService } from '../../core/services/event-data.service';
import { FadeInDirective } from '../../shared/directives/fade-in.directive';

@Component({
  selector: 'app-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FadeInDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  private readonly eventDataService = inject(EventDataService);

  readonly eventInfo = this.eventDataService.eventInfo;
  readonly speakerCount = this.eventDataService.speakerCount;
  readonly programSlotCount = this.eventDataService.programSlotCount;

  readonly highlights = [
    { icon: 'users', value: 'N+', label: 'Участников' },
    { icon: 'mic', value: 'N', label: 'Спикеров' },
    { icon: 'clock', value: 'N', label: 'Часов контента' },
    { icon: 'coffee', value: 'N', label: 'Дней' },
  ];
}
