import { HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
) => {
  return next(req).pipe(
    catchError((error) => {
      const message = error?.error?.message || error?.message || 'Неизвестная ошибка';
      console.error(`[HTTP Error] ${req.method} ${req.url}:`, message);
      return throwError(() => error);
    }),
  );
};
