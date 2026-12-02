import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

const SITE = "It's Coffee Time";
const DEFAULT_DESCRIPTION =
  'Um espaço para explorar o universo do café, conhecer sua história, descobrir métodos de preparo e aprender a apreciar cada xícara.';

export interface PageMeta {
  /** Sem o nome do site; omitido na Home. */
  title?: string;
  description?: string;
  image?: string;
  type?: 'website' | 'article';
  noIndex?: boolean;
}

/** Título e metadados básicos de cada página (RNF07). */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  set({ title, description, image, type = 'website', noIndex }: PageMeta): void {
    const fullTitle = title ? `${title} | ${SITE}` : SITE;
    const text = description || DEFAULT_DESCRIPTION;

    this.title.setTitle(fullTitle);
    this.meta.updateTag({ name: 'description', content: text });
    this.meta.updateTag({ property: 'og:title', content: fullTitle });
    this.meta.updateTag({ property: 'og:description', content: text });
    this.meta.updateTag({ property: 'og:type', content: type });

    if (image) {
      const url = new URL(image, this.document.baseURI).href;
      this.meta.updateTag({ property: 'og:image', content: url });
    } else {
      this.meta.removeTag('property="og:image"');
    }

    if (noIndex) {
      this.meta.updateTag({ name: 'robots', content: 'noindex' });
    } else {
      this.meta.removeTag('name="robots"');
    }
  }
}
