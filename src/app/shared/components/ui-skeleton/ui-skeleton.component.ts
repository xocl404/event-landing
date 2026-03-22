import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-ui-skeleton',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './ui-skeleton.component.scss',
  template: `
    <div
      class="skeleton"
      [style.width]="width()"
      [style.height]="height()"
      [style.border-radius]="rounded() ? '50%' : '0.5rem'"
    ></div>
  `,
})
export class UiSkeletonComponent {
  readonly width = input('100%');
  readonly height = input('1rem');
  readonly rounded = input(false);
}
