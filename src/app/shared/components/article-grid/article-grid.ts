import { Component, input } from '@angular/core';
import { Article } from '../../../core/models/article.model';
import { ArticleCard } from '../article-card/article-card';
import { EmptyState } from '../empty-state/empty-state';

@Component({
  imports: [ArticleCard, EmptyState],
  selector: 'app-article-grid',
  styleUrl: './article-grid.scss',
  templateUrl: './article-grid.html',
})
export class ArticleGrid {
  readonly articles = input.required<readonly Article[]>();
  /** Quantas imagens carregar de imediato; 0 quando o grid fica abaixo da dobra. */
  readonly eagerCount = input(3);
  readonly emptyMessage = input('Nenhum artigo encontrado.');
}
