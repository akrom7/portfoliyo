// Loads a locale JSON file. Next.js can import JSON at build time.
import en from '../locales/en.json';
import ru from '../locales/ru.json';
import uz from '../locales/uz.json';
import type { Locale } from './types';
import { applyUzbekOrthography } from './i18n';

const dicts: Record<Locale, Record<string, unknown>> = {
  en: en as Record<string, unknown>,
  ru: ru as Record<string, unknown>,
  uz: uz as Record<string, unknown>,
};

// Look up a dotted path like "hero.viewProjects" in a dictionary.
export function translate(locale: Locale, key: string): string {
  const dict = dicts[locale] ?? dicts.en;
  const parts = key.split('.');
  let cur: unknown = dict;
  for (const p of parts) {
    if (cur && typeof cur === 'object' && p in (cur as Record<string, unknown>)) {
      cur = (cur as Record<string, unknown>)[p];
    } else {
      // fallback to English
      cur = undefined;
      break;
    }
  }
  if (typeof cur === 'string') {
    if (locale === 'uz' && key === 'projects.galleryDescription') return cur;
    return locale === 'uz' ? applyUzbekOrthography(cur) : cur;
  }
  // try English fallback
  let fb: unknown = dicts.en;
  for (const p of parts) {
    if (fb && typeof fb === 'object' && p in (fb as Record<string, unknown>)) {
      fb = (fb as Record<string, unknown>)[p];
    } else {
      return key; // last resort
    }
  }
  return typeof fb === 'string' ? fb : key;
}

export function getDict(locale: Locale) {
  return dicts[locale] ?? dicts.en;
}
