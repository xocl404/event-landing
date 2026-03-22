import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';

export interface CookieOptions {
  expires?: number | Date;
  path?: string;
  domain?: string;
  secure?: boolean;
  sameSite?: 'Lax' | 'Strict' | 'None';
}

@Injectable({ providedIn: 'root' })
export class CookieService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);

  get(name: string): string | null {
    if (!isPlatformBrowser(this.platformId)) return null;

    const matches = this.document.cookie.match(
      new RegExp('(?:^|; )' + name.replace(/([.$?*|{}()[\]\\/+^])/g, '\\$1') + '=([^;]*)'),
    );
    return matches ? decodeURIComponent(matches[1]) : null;
  }

  set(name: string, value: string, options: CookieOptions = {}): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const opts: CookieOptions = {
      path: '/',
      sameSite: 'Lax',
      ...options,
    };

    let cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}`;

    if (opts.expires instanceof Date) {
      cookie += `; expires=${opts.expires.toUTCString()}`;
    } else if (typeof opts.expires === 'number') {
      const date = new Date();
      date.setTime(date.getTime() + opts.expires * 24 * 60 * 60 * 1000);
      cookie += `; expires=${date.toUTCString()}`;
    }

    if (opts.path) cookie += `; path=${opts.path}`;
    if (opts.domain) cookie += `; domain=${opts.domain}`;
    if (opts.secure) cookie += '; secure';
    if (opts.sameSite) cookie += `; SameSite=${opts.sameSite}`;

    this.document.cookie = cookie;
  }

  delete(name: string, path = '/'): void {
    this.set(name, '', { expires: -1, path });
  }

  has(name: string): boolean {
    return this.get(name) !== null;
  }
}
