import { NxWelcome } from './nx-welcome';
import { Route } from '@angular/router';
import { loadRemote } from '@module-federation/enhanced/runtime';

export const appRoutes: Route[] = [
  {
    path: 'estoque',
    loadChildren: () =>
      loadRemote<typeof import('estoque/Routes')>('estoque/Routes').then(
        (m) => m!.remoteRoutes,
      ),
  },
  {
    path: 'vendas',
    loadChildren: () =>
      loadRemote<typeof import('vendas/Routes')>('vendas/Routes').then(
        (m) => m!.remoteRoutes,
      ),
  },
  {
    path: '',
    component: NxWelcome,
  },
];
