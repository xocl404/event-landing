import { computed, Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoadingService {
  private readonly _activeRequests = signal(0);

  readonly isLoading = computed(() => this._activeRequests() > 0);

  show(): void {
    this._activeRequests.update(v => v + 1);
  }

  hide(): void {
    this._activeRequests.update(v => Math.max(0, v - 1));
  }
}
