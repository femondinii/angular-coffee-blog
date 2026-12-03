import { Routes } from '@angular/router';
import { ArticleDetail } from './pages/article-detail/article-detail';
import { ArticleList } from './pages/article-list/article-list';
import { Credits } from './pages/credits/credits';
import { Home } from './pages/home/home';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'artigos', component: ArticleList },
  { path: 'artigo/:slug', component: ArticleDetail },
  { path: 'categoria/:slug', component: ArticleList },
  { path: 'creditos', component: Credits },
  { path: '**', component: NotFound },
];
