import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-ui-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './ui-card.component.scss',
  template: `
    <div class="card" [class.card--hoverable]="hoverable()">
      <ng-content />
    </div>
  `,
})
export class UiCardComponent {
  readonly hoverable = input(false);
}
