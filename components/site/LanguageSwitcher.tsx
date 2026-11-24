'use client';

// One-click flag-based language switcher.

import { useI18n } from '@/lib/i18n-context';
import { Button } from '@/components/ui/button';
import type { Locale } from '@/lib/types';

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale, t } = useI18n();
  const langs: { locale: Locale; code: string }[] = [
    { locale: 'en', code: 'EN' },
    { locale: 'ru', code: 'RU' },
    { locale: 'uz', code: 'UZ' },
  ];
  return (
    <div className="flex items-center gap-0.5" role="group" aria-label={t('language.label')}>
      {langs.map(({ locale: language, code }) => (
        <Button
          key={language}
          type="button"
          variant="ghost"
          size="sm"
          aria-label={t(`language.${language}`)}
          aria-pressed={locale === language}
          title={t(`language.${language}`)}
          onClick={() => setLocale(language)}
          className={`${compact ? 'h-8 px-2' : 'h-9 px-2'} gap-1.5 ${
            locale === language ? 'bg-accent/10 ring-1 ring-accent/30' : ''
          }`}
        >
          <LocaleFlag locale={language} />
          <span className="text-xs font-semibold">{code}</span>
        </Button>
      ))}
    </div>
  );
}

function LocaleFlag({ locale }: { locale: Locale }) {
  if (locale === 'en') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 16" className="h-4 w-6 rounded-[2px] shadow-sm">
        <rect width="24" height="16" fill="#012169" />
        <path d="M0 0 24 16M24 0 0 16" stroke="#fff" strokeWidth="4" />
        <path d="M0 0 24 16M24 0 0 16" stroke="#C8102E" strokeWidth="1.5" />
        <path d="M12 0v16M0 8h24" stroke="#fff" strokeWidth="6" />
        <path d="M12 0v16M0 8h24" stroke="#C8102E" strokeWidth="2.5" />
      </svg>
    );
  }

  if (locale === 'ru') {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 16" className="h-4 w-6 rounded-[2px] shadow-sm">
        <rect width="24" height="16" rx="1" fill="#fff" />
        <path d="M0 5.33h24v5.34H0z" fill="#0039A6" />
        <path d="M0 10.67h24V16H0z" fill="#D52B1E" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 16" className="h-4 w-6 rounded-[2px] shadow-sm">
      <rect width="24" height="16" rx="1" fill="#1EB53A" />
      <path d="M0 0h24v5H0z" fill="#0099B5" />
      <path d="M0 5.2h24v.7H0zM0 10.1h24v.7H0z" fill="#CE1126" />
      <path d="M0 5.9h24v4.2H0z" fill="#fff" />
      <circle cx="4.1" cy="2.7" r="2" fill="#fff" />
      <circle cx="4.8" cy="2.2" r="1.8" fill="#0099B5" />
      <path d="M8 1.1 8.3 2l1-.1-.8.6.3.9-.8-.6-.8.6.3-.9-.8-.6 1 .1zM10.5 2.2l.25.65.7-.05-.55.4.2.65-.6-.4-.55.4.2-.65-.55-.4.7.05zM8 3.2l.25.65.7-.05-.55.4.2.65-.6-.4-.55.4.2-.65-.55-.4.7.05z" fill="#fff" />
    </svg>
  );
}
