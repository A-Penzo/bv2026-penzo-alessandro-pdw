import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { apiCredentialsInterceptor } from '@core/api/interceptor/api-credentials.interceptor';
import { csrfInterceptor } from '@core/api/interceptor/csrf.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptors([apiCredentialsInterceptor, csrfInterceptor])),
    provideRouter(routes, withComponentInputBinding()),
  ],
};
