import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Article } from '../../../core/models/article.model';

@Component({
  imports: [DatePipe, RouterLink],
  selector: 'app-featured-article',
  styleUrl: './featured-article.scss',
  templateUrl: './featured-article.html',
})
export class FeaturedArticle {
  readonly article = input.required<Article>();
}
