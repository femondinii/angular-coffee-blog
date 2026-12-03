import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'artigos',
    loadComponent: () => import('./pages/article-list/article-list').then((m) => m.ArticleList),
  },
  {
    path: 'artigo/:slug',
    loadComponent: () =>
      import('./pages/article-detail/article-detail').then((m) => m.ArticleDetail),
  },
  {
    path: 'categoria/:slug',
    loadComponent: () => import('./pages/article-list/article-list').then((m) => m.ArticleList),
  },
  {
    path: 'creditos',
    loadComponent: () => import('./pages/credits/credits').then((m) => m.Credits),
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound),
  },
];
