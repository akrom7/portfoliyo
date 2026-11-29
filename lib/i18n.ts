// Helpers for translating content that stores per-language fields.

import type { LocalizedField, Locale } from './types';

export function applyUzbekOrthography(text: string): string {
  return text
    .replace(/[Oo][\u02BB\u02BC\u2018\u2019']/g, (match) => match[0] === 'O' ? 'Ö' : 'ö')
    .replace(/[Gg][\u02BB\u02BC\u2018\u2019']/g, (match) => match[0] === 'G' ? 'Ğ' : 'ğ')
    .replace(/Sh|sh/g, (match) => match === 'Sh' ? 'Ş' : 'ş')
    .replace(/Ch|ch/g, (match) => match === 'Ch' ? 'Ç' : 'ç');
}

const chartLabels: Record<string, LocalizedField> = {
  Янв: { en: 'Jan', ru: 'Янв', uz: 'Yan' },
  Фев: { en: 'Feb', ru: 'Фев', uz: 'Fev' },
  Мар: { en: 'Mar', ru: 'Мар', uz: 'Mar' },
  Апр: { en: 'Apr', ru: 'Апр', uz: 'Apr' },
  Май: { en: 'May', ru: 'Май', uz: 'May' },
  Июн: { en: 'Jun', ru: 'Июн', uz: 'Iyun' },
  Июл: { en: 'Jul', ru: 'Июл', uz: 'Iyul' },
  Авг: { en: 'Aug', ru: 'Авг', uz: 'Avg' },
  Сен: { en: 'Sep', ru: 'Сен', uz: 'Sen' },
  Окт: { en: 'Oct', ru: 'Окт', uz: 'Okt' },
  Ноя: { en: 'Nov', ru: 'Ноя', uz: 'Noy' },
  Дек: { en: 'Dec', ru: 'Дек', uz: 'Dek' },
  'Аэрофлот': { en: 'Aeroflot', ru: 'Аэрофлот', uz: 'Aeroflot' },
  Sotuv: { en: 'Sales', ru: 'Продажи', uz: 'Sotuv' },
  Tashrif: { en: 'Visits', ru: 'Визиты', uz: 'Tashrif' },
};

export function tr(field: LocalizedField | undefined, locale: Locale): string {
  if (!field) return '';
  if (locale === 'en') return field.en ?? '';
  const v = field[locale];
  if (v && v.trim().length > 0) {
    return locale === 'uz' ? applyUzbekOrthography(v) : v;
  }
  return field.en ?? ''; // fallback
}

export function localizeChartLabel(label: string, locale: Locale): string {
  return chartLabels[label] ? tr(chartLabels[label], locale) : label;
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
