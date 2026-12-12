import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from '@root/router/app.config';
import { App } from '@root/router/';

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
