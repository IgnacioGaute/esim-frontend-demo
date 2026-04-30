export interface Country {
  name: string;
  description: string;
  iso: string;
  flag?: any;
}

export type TypeLanguage = 'ES' | 'EN';

export interface Continents {
  id: string;
  name: string;
}
