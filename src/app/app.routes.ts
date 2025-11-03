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
