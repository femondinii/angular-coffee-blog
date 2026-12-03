import { TestBed } from '@angular/core/testing';
import { ArticleService } from './article.service';

describe('ArticleService', () => {
  let service: ArticleService;

  beforeEach(() => (service = TestBed.inject(ArticleService)));

  it('retorna os 8 artigos, do mais recente ao mais antigo', () => {
    const dates = service.getAll().map((a) => a.publishedAt);
    expect(dates).toHaveLength(8);
    expect(dates).toEqual([...dates].sort().reverse());
  });

  it('tem slugs únicos e categorias cadastradas', () => {
    const articles = service.getAll();
    const categories = service.getCategories();
    expect(new Set(articles.map((a) => a.slug)).size).toBe(articles.length);
    expect(articles.every((a) => categories.includes(a.category))).toBe(true);
  });

  it('retorna o destaque', () => {
    expect(service.getFeatured()?.slug).toBe('historia-do-cafe');
  });

  it('busca por slug', () => {
    expect(service.getBySlug('historia-do-cafe')?.title).toContain('história do café');
    expect(service.getBySlug('nao-existe')).toBeUndefined();
  });

  it('filtra por slug de categoria', () => {
    const result = service.getByCategory('metodos-de-preparo');
    expect(result.map((a) => a.slug).sort()).toEqual([
      'cafe-na-prensa-francesa',
      'guia-do-metodo-v60',
    ]);
    expect(service.getByCategory('nao-existe')).toEqual([]);
  });

  it('pesquisa no título ignorando maiúsculas e acentos', () => {
    expect(service.searchByTitle('  ARABICA ').map((a) => a.slug)).toEqual(['arabica-vs-robusta']);
    expect(service.searchByTitle('')).toHaveLength(8);
    expect(service.searchByTitle('chá verde')).toEqual([]);
  });

  it('pesquisa só dentro da lista recebida', () => {
    const preparo = service.getByCategory('metodos-de-preparo');
    expect(service.searchByTitle('prensa', preparo)).toHaveLength(1);
    expect(service.searchByTitle('arabica', preparo)).toEqual([]);
  });

  it('sugere relacionados priorizando a categoria, sem repetir o artigo', () => {
    const article = service.getBySlug('cafe-na-prensa-francesa')!;
    const related = service.getRelated(article);
    expect(related.map((a) => a.slug)).toEqual(['guia-do-metodo-v60', 'como-escolher-a-moagem']);
    expect(related).not.toContain(article);
  });
});
