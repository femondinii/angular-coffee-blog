import { Component, input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  styleUrl: './empty-state.scss',
  templateUrl: './empty-state.html',
})
export class EmptyState {
  readonly message = input('Nenhum artigo encontrado.');
}
