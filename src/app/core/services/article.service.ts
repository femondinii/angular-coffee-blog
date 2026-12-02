import { Injectable } from '@angular/core';
import { ARTICLES } from '../data/articles.data';
import { CATEGORIES } from '../data/categories.data';
import { Article } from '../models/article.model';
import { Category } from '../models/category.model';

/** Minúsculas e sem acentos, para comparar textos digitados pelo leitor. */
const normalize = (text: string): string =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim();

@Injectable({ providedIn: 'root' })
export class ArticleService {
  /** Do mais recente para o mais antigo. */
  private readonly articles = [...ARTICLES].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );

  getAll(): Article[] {
    return [...this.articles];
  }

  getFeatured(): Article[] {
    return this.articles.filter((article) => article.featured);
  }

  getRecent(limit: number): Article[] {
    return this.articles.slice(0, limit);
  }

  getBySlug(slug: string): Article | undefined {
    return this.articles.find((article) => article.slug === slug);
  }

  getByCategory(categorySlug: string): Article[] {
    const category = this.getCategoryBySlug(categorySlug);
    return this.articles.filter((article) => article.category === category?.name);
  }

  searchByTitle(term: string): Article[] {
    const query = normalize(term);
    return this.articles.filter((article) => normalize(article.title).includes(query));
  }

  /** Mesma categoria primeiro; depois, quem tem mais tags em comum. */
  getRelated(article: Article, limit = 3): Article[] {
    const score = (other: Article) =>
      (other.category === article.category ? 100 : 0) +
      other.tags.filter((tag) => article.tags.includes(tag)).length;

    return this.articles
      .filter((other) => other.id !== article.id && score(other) > 0)
      .sort((a, b) => score(b) - score(a))
      .slice(0, limit);
  }

  getCategories(): readonly Category[] {
    return CATEGORIES;
  }

  getCategoryBySlug(slug: string): Category | undefined {
    return CATEGORIES.find((category) => category.slug === slug);
  }
}
