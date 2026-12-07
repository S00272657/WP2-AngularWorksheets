import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideAppInitializer } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { errorInterceptor } from './core/error.interceptor';
import { withInterceptors } from '@angular/common/http';
import { AuthInterceptor } from './core/auth.interceptor';
import { AuthCustomService } from './core/auth/auth-custom.service';
import { inject } from '@angular/core';
import { catchError, of } from 'rxjs';

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withInterceptors([errorInterceptor, AuthInterceptor])),
    provideAppInitializer(() => {
      const auth = inject(AuthCustomService);
      return auth.refresh().pipe(catchError(() => of(null)));
    }),

  ]
};
