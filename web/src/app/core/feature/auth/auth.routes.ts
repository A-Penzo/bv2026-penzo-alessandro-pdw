import { Routes } from '@angular/router';
import { AppNode } from '@core/data';
import { AuthLayout } from './router/auth-layout/auth-layout';

export const AuthRoutes: Routes = [
  {
    path: AppNode.DEFAULT,
    loadComponent: () => import('./router/').then((r) => r.AuthRouter),
    children: [
      {
        path: AppNode.DEFAULT,
        component: AuthLayout,
        redirectTo: AppNode.SIGN_IN,
        pathMatch: 'full',
      },
      {
        path: AppNode.SIGN_IN,
        loadComponent: () => import('./page/').then((p) => p.SignInPage),
      },
      {
        path: AppNode.SIGN_UP,
        loadComponent: () => import('./page/').then((p) => p.SignUpPage),
      },
      {
        path: 'me/:name/:firstname',
        loadComponent: () => import('./page/').then((p) => p.MePage),
      },
    ],
  },
  {
    path: '**',
    loadComponent: () => import('./page/').then((p) => p.FallBackPage),
  },
];
