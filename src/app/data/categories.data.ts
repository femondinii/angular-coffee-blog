import { Category } from '../models';

/** Cada artigo aponta para uma destas categorias (ex.: `category: CATEGORY.curiosidades`). */
export const CATEGORY = {
  curiosidades: {
    slug: 'curiosidades',
    name: 'Curiosidades',
    description: 'História, cultura e fatos sobre a produção do café.',
  },
  metodosDePreparo: {
    slug: 'metodos-de-preparo',
    name: 'Métodos de preparo',
    description: 'V60, prensa francesa, espresso e outras formas de extração.',
  },
  tiposDeCafe: {
    slug: 'tipos-de-cafe',
    name: 'Tipos de café',
    description: 'Espécies, variedades, torras e características sensoriais.',
  },
  receitasEDicas: {
    slug: 'receitas-e-dicas',
    name: 'Receitas e dicas',
    description: 'Bebidas, receitas e cuidados para o dia a dia.',
  },
} satisfies Record<string, Category>;

/** Na ordem em que aparecem nos menus. */
export const CATEGORIES: readonly Category[] = Object.values(CATEGORY);
