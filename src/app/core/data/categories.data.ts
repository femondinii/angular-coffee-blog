import { Category } from '../models/category.model';

export const CATEGORIES: readonly Category[] = [
  {
    slug: 'curiosidades',
    name: 'Curiosidades',
    description: 'História, cultura e fatos sobre a produção do café.',
  },
  {
    slug: 'metodos-de-preparo',
    name: 'Métodos de preparo',
    description: 'V60, prensa francesa, espresso e outras formas de extração.',
  },
  {
    slug: 'tipos-de-cafe',
    name: 'Tipos de café',
    description: 'Espécies, variedades, torras e características sensoriais.',
  },
  {
    slug: 'receitas-e-dicas',
    name: 'Receitas e dicas',
    description: 'Bebidas, receitas e cuidados para o dia a dia.',
  },
];
