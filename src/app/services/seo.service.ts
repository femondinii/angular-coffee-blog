import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

const SITE = "It's Coffee Time";
const DEFAULT_DESCRIPTION =
  'Um espaço para explorar o universo do café, conhecer sua história, descobrir métodos de preparo e aprender a apreciar cada xícara.';

export interface PageMeta {
  /** Sem o nome do site; omitido na Home. */
  title?: string;
  description?: string;
  /** Pede aos buscadores que não indexem a página (usado no 404). */
  noIndex?: boolean;
}

/** Título e descrição de cada página (RNF07). */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  set({ title, description, noIndex }: PageMeta): void {
    this.title.setTitle(title ? `${title} | ${SITE}` : SITE);
    this.meta.updateTag({ name: 'description', content: description || DEFAULT_DESCRIPTION });

    if (noIndex) {
      this.meta.updateTag({ name: 'robots', content: 'noindex' });
    } else {
      this.meta.removeTag('name="robots"');
    }
  }
}
