import { HttpInterceptorFn } from '@angular/common/http';

export const telescopeInterceptor: HttpInterceptorFn = (request, next) =>
  next(request.url === 'extra-planets.json'
    ? request.clone({ setHeaders: { 'X-Telescope': 'Galaxy Builder' } })
    : request);
