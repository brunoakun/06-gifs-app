import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'dashboard',
    loadComponent: () => import('./gifs/pages/dashboard/dashboard').then((c) => c.DashboardPage),

    children: [
      {
        path: 'trending',
        loadComponent: () => import('./gifs/pages/trending/trending').then((c) => c.TrendingPage),
      },
      {
        path: 'search',
        loadComponent: () => import('./gifs/pages/search/search').then((c) => c.SearchPage),
      },
      {
        path: 'signals',
        loadComponent: () => import('./gifs/pages/signals/signals').then((c) => c.SignalsPage),
      },
      {
        path: 'dragonball',
        loadComponent: () =>
          import('./dragonball/pages/dragonball-page/dragonball-page').then(
            (c) => c.DragonballPage
          ),
      },
      {
        path: 'dragonball-super',
        loadComponent: () =>
          import('./dragonball/pages/dragonball-super-page/dragonball-super-page').then(
            (c) => c.DragonballSuperPage
          ),
      },
      {
        path: '**',
        redirectTo: 'trending',
      },
    ],
  },

  {
    path: '**',
    redirectTo: 'dashboard',
  },
];
