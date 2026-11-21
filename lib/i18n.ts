// Helpers for translating content that stores per-language fields.

import type { LocalizedField, Locale } from './types';

export function tr(field: LocalizedField | undefined, locale: Locale): string {
  if (!field) return '';
  if (locale === 'en') return field.en ?? '';
  const v = field[locale];
  if (v && v.trim().length > 0) return v;
  return field.en ?? ''; // fallback
}

export function trArray(items: LocalizedField[] | undefined, locale: Locale): string[] {
  if (!items) return [];
  return items.map((i) => tr(i, locale));
}

// Build a localized field object from a form's three-language inputs.
export function buildLocalized(en: string, ru: string, uz: string): LocalizedField {
  return {
    en: en ?? '',
    ru: ru && ru.trim().length > 0 ? ru : undefined,
    uz: uz && uz.trim().length > 0 ? uz : undefined,
  };
}
