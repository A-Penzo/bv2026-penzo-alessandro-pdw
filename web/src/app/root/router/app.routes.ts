import { Routes } from '@angular/router';
import { AppNode } from '@core/data';

export const routes: Routes = [
  {
    path: AppNode.DEFAULT,
    loadChildren: () =>
      import('@feature/dashboard/dashboard.routes').then((r) => r.DashboardRoutes),
  },
  {
    path: AppNode.AUTH,
    loadChildren: () => import('@auth/auth.routes').then((r) => r.AuthRoutes),
  },
  {
    path: '**',
    loadChildren: () =>
      import('@feature/dashboard/dashboard.routes').then((r) => r.DashboardRoutes),
  },
];
