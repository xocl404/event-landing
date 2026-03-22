import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-ui-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './ui-button.component.scss',
  template: `
    <button
      [type]="type()"
      [disabled]="disabled() || loading()"
      [class]="computedClass()"
      (click)="handleClick()"
    >
      @if (loading()) {
        <span class="btn-spinner"></span>
      }
      <ng-content />
    </button>
  `,
})
export class UiButtonComponent {
  readonly variant = input<'primary' | 'secondary' | 'outline'>('primary');
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly type = input<'button' | 'submit'>('button');
  readonly disabled = input(false);
  readonly loading = input(false);
  readonly fullWidth = input(false);
  readonly btnClick = output<void>();

  protected computedClass(): string {
    const base = 'btn';
    const v = `btn--${this.variant()}`;
    const s = `btn--${this.size()}`;
    const fw = this.fullWidth() ? 'btn--full' : '';
    const ld = this.loading() ? 'btn--loading' : '';
    return [base, v, s, fw, ld].filter(Boolean).join(' ');
  }

  protected handleClick(): void {
    if (!this.disabled() && !this.loading()) {
      this.btnClick.emit();
    }
  }
}
