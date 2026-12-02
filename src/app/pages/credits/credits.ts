import { Component, inject } from '@angular/core';
import { PHOTO_CREDITS } from '../../core/data/credits.data';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-credits',
  styleUrl: './credits.scss',
  templateUrl: './credits.html',
})
export class Credits {
  protected readonly photos = PHOTO_CREDITS;

  constructor() {
    inject(SeoService).set({ title: 'Créditos', description: 'Autores e licenças das fotos.' });
  }
}
