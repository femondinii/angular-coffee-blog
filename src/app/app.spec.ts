import { TestBed } from '@angular/core/testing';
import { Meta, Title } from '@angular/platform-browser';
import { Router, provideRouter, withComponentInputBinding } from '@angular/router';
import { App } from './app';
import { ArticleService } from './services/article.service';
import { routes } from './app.routes';

describe('App', () => {
  // A primeira carga das páginas é lenta no ambiente de teste; não conta no limite de cada teste.
  beforeAll(async () => {
    await Promise.all([
      import('./pages/home/home'),
      import('./pages/article-list/article-list'),
      import('./pages/article-detail/article-detail'),
      import('./pages/credits/credits'),
      import('./pages/not-found/not-found'),
    ]);
  }, 30_000);

  const setup = async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes, withComponentInputBinding())],
    });
    const fixture = TestBed.createComponent(App);
    const element: HTMLElement = fixture.nativeElement;
    const go = async (url: string) => {
      await TestBed.inject(Router).navigateByUrl(url);
      await fixture.whenStable();
    };
    return { element, go };
  };

  it('esconde a busca do header onde a página já tem uma', async () => {
    const { element, go } = await setup();
    const headerSearch = () => element.querySelector('app-header app-search-bar');

    await go('/');
    expect(headerSearch()).not.toBeNull();
    await go('/artigos?q=v60');
    expect(headerSearch()).toBeNull();
    await go('/categoria/curiosidades');
    expect(headerSearch()).toBeNull();
    await go('/artigo/historia-do-cafe');
    expect(headerSearch()).not.toBeNull();
  });

  it('leva o foco ao conteúdo ao trocar de página, mas não ao pesquisar', async () => {
    const { element, go } = await setup();
    const main = element.querySelector('main');

    await go('/');
    expect(document.activeElement).not.toBe(main);
    await go('/artigos');
    expect(document.activeElement).toBe(main);
    main!.blur();
    await go('/artigos?q=v60');
    expect(document.activeElement).not.toBe(main);
  });

  it('define título e metadados em cada página', async () => {
    const { go } = await setup();
    const title = TestBed.inject(Title);
    const meta = TestBed.inject(Meta);

    await go('/artigo/historia-do-cafe');
    expect(title.getTitle()).toBe("A história do café: da Etiópia ao mundo | It's Coffee Time");
    expect(meta.getTag('property="og:image"')?.content).toContain('historia-cafe.jpg');
    expect(meta.getTag('name="description"')?.content).toContain('Das montanhas');

    await go('/artigo/nao-existe');
    expect(title.getTitle()).toBe("Página não encontrada | It's Coffee Time");
    expect(meta.getTag('name="robots"')?.content).toBe('noindex');
    expect(meta.getTag('property="og:image"')).toBeNull();

    await go('/categoria/curiosidades');
    expect(title.getTitle()).toBe("Curiosidades | It's Coffee Time");
    expect(meta.getTag('name="robots"')).toBeNull();

    await go('/');
    expect(title.getTitle()).toBe("It's Coffee Time");
  });

  it('credita todas as fotos usadas nos artigos', async () => {
    const { element, go } = await setup();
    await go('/creditos');
    const credited = [...element.querySelectorAll('app-credits img')].map((i) =>
      i.getAttribute('src'),
    );
    const used = TestBed.inject(ArticleService)
      .getAll()
      .map((a) => a.imageUrl);
    expect(credited.sort()).toEqual(used.sort());
  });
});
