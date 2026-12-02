import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArticleService } from '../../core/services/article.service';
import { SeoService } from '../../core/services/seo.service';
import { ArticleGrid } from '../../shared/components/article-grid/article-grid';
import { CategoryList } from '../../shared/components/category-list/category-list';
import { FeaturedArticle } from '../../shared/components/featured-article/featured-article';

@Component({
  imports: [ArticleGrid, CategoryList, FeaturedArticle, RouterLink],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  private readonly articleService = inject(ArticleService);

  protected readonly featured = this.articleService.getFeatured()[0];
  /** O destaque não se repete entre os recentes. */
  protected readonly recent = this.articleService
    .getAll()
    .filter((article) => article.id !== this.featured?.id)
    .slice(0, 6);

  constructor() {
    inject(SeoService).set({});
  }
}
