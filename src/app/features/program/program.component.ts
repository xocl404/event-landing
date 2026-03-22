import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { EventDataService } from '../../core/services/event-data.service';
import { FadeInDirective } from '../../shared/directives/fade-in.directive';

@Component({
  selector: 'app-program',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FadeInDirective],
  templateUrl: './program.component.html',
  styleUrl: './program.component.scss',
})
export class ProgramComponent {
  private readonly eventDataService = inject(EventDataService);
  readonly program = this.eventDataService.program;
}
