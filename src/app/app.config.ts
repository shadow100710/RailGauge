import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners
} from '@angular/core';

import { provideRouter } from '@angular/router';

import {
  provideHttpClient,
  withInterceptors
} from '@angular/common/http';

import { routes } from './app.routes';
import { importProvidersFrom } from '@angular/core';

import { FormsModule } from '@angular/forms';


import { authInterceptor }
from './core/interceptors/auth-interceptor';

export const appConfig: ApplicationConfig = {

  providers: [

    provideBrowserGlobalErrorListeners(),

    provideRouter(routes),

    provideHttpClient(

      withInterceptors([
        authInterceptor
      ])

    ),
     importProvidersFrom(FormsModule)
  ]

};