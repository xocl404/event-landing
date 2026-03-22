import { ChangeDetectionStrategy, Component, forwardRef, input, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-ui-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './ui-input.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => UiInputComponent),
      multi: true,
    },
  ],
  template: `
    <div class="input-wrapper" [class.input-wrapper--error]="hasError()" [class.input-wrapper--focused]="focused()">
      @if (label()) {
        <label class="input-label" [for]="inputId()">{{ label() }}</label>
      }
      <input
        class="input-field"
        [id]="inputId()"
        [type]="type()"
        [placeholder]="placeholder()"
        [value]="value()"
        [disabled]="isDisabled()"
        (input)="onInput($event)"
        (blur)="onBlur()"
        (focus)="focused.set(true)"
      />
      @if (hasError() && errorMessage()) {
        <span class="input-error">{{ errorMessage() }}</span>
      }
    </div>
  `,
})
export class UiInputComponent implements ControlValueAccessor {
  readonly label = input('');
  readonly placeholder = input('');
  readonly type = input<'text' | 'email' | 'tel'>('text');
  readonly inputId = input('');
  readonly hasError = input(false);
  readonly errorMessage = input('');

  readonly value = signal('');
  readonly isDisabled = signal(false);
  readonly focused = signal(false);

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(value: string): void {
    this.value.set(value ?? '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled.set(isDisabled);
  }

  protected onInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.value.set(target.value);
    this.onChange(target.value);
  }

  protected onBlur(): void {
    this.focused.set(false);
    this.onTouched();
  }
}
