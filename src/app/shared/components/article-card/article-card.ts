import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Article } from '../../../core/models/article.model';

@Component({
  imports: [DatePipe, RouterLink],
  selector: 'app-article-card',
  styleUrl: './article-card.scss',
  templateUrl: './article-card.html',
})
export class ArticleCard {
  readonly article = input.required<Article>();
  /** Carrega a imagem de imediato (cards visíveis na abertura da página). */
  readonly eager = input(false);
}
