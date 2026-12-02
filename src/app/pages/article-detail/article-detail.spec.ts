import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';

describe('Detalhe do artigo', () => {
  let harness: RouterTestingHarness;

  // A primeira carga da página é lenta no ambiente de teste; não conta no limite de cada teste.
  beforeAll(async () => {
    await import('./article-detail');
  }, 30_000);

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding())],
    });
    harness = await RouterTestingHarness.create();
  });

  const page = () => harness.routeNativeElement!;
  const text = (selector: string) => page().querySelector(selector)?.textContent?.trim();

  it('mostra os dados e o conteúdo do artigo', async () => {
    await harness.navigateByUrl('/artigo/historia-do-cafe');

    expect(text('h1')).toBe('A história do café: da Etiópia ao mundo');
    expect(text('.meta')).toContain("It's Coffee Time");
    expect(text('.meta')).toContain('3 min de leitura');
    expect(page().querySelectorAll('.content h2').length).toBeGreaterThan(0);
    expect(page().querySelector('.tag')?.getAttribute('href')).toBe('/categoria/curiosidades');
    expect(page().querySelector('.back')?.getAttribute('href')).toBe('/artigos');
  });

  it('atualiza a página ao navegar para outro artigo', async () => {
    await harness.navigateByUrl('/artigo/cafe-na-prensa-francesa');
    expect(page().querySelectorAll('app-article-card')).toHaveLength(2);

    await harness.navigateByUrl('/artigo/guia-do-metodo-v60');
    expect(text('h1')).toBe('Guia completo do método V60');
  });

  it('mostra o 404 para artigo inexistente', async () => {
    await harness.navigateByUrl('/artigo/nao-existe');
    expect(page().querySelector('app-not-found')).not.toBeNull();
  });
});
