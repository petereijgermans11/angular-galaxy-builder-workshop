import { HttpInterceptorFn } from '@angular/common/http';
import { finalize } from 'rxjs';

export const telescopeInterceptor: HttpInterceptorFn = (req, next) => {
  const start = Date.now();

  return next(req).pipe(
    finalize(() => console.log(`📡 ${req.url}: ${Date.now() - start} ms`)),
  );
};
