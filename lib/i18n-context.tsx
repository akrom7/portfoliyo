'use client';

// Global context for locale + theme, persisted to localStorage.
// Language also updates <html lang>. Theme is applied immediately to
// avoid a white flash (see ThemeScript in layout).

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Locale, ThemeMode } from './types';
import { translate } from './locales';

type I18nContextValue = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  theme: ThemeMode;
  setTheme: (t: ThemeMode) => void;
  toggleTheme: () => void;
  t: (key: string) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

const LOCALE_KEY = 'portfolio-locale';
const THEME_KEY = 'portfolio-theme';

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en');
  const [theme, setThemeState] = useState<ThemeMode>('light');
  const [ready, setReady] = useState(false);

  // Load persisted prefs on mount.
  useEffect(() => {
    const savedLocale = (typeof localStorage !== 'undefined'
      ? localStorage.getItem(LOCALE_KEY)
      : null) as Locale | null;
    const savedTheme = (typeof localStorage !== 'undefined'
      ? localStorage.getItem(THEME_KEY)
      : null) as ThemeMode | null;
    if (savedLocale && ['en', 'ru', 'uz'].includes(savedLocale)) {
      setLocaleState(savedLocale);
    }
    if (savedTheme === 'light' || savedTheme === 'dark') {
      setThemeState(savedTheme);
    } else if (typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setThemeState('dark');
    }
    setReady(true);
  }, []);

  // Apply theme class to <html>.
  useEffect(() => {
    if (!ready) return;
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    localStorage.setItem(THEME_KEY, theme);
  }, [theme, ready]);

  // Apply <html lang>.
  useEffect(() => {
    if (!ready) return;
    document.documentElement.lang = locale;
    localStorage.setItem(LOCALE_KEY, locale);
  }, [locale, ready]);

  const setLocale = useCallback((l: Locale) => setLocaleState(l), []);
  const setTheme = useCallback((t: ThemeMode) => setThemeState(t), []);
  const toggleTheme = useCallback(
    () => setThemeState((p) => (p === 'dark' ? 'light' : 'dark')),
    []
  );

  const t = useCallback((key: string) => translate(locale, key), [locale]);

  const value = useMemo(
    () => ({ locale, setLocale, theme, setTheme, toggleTheme, t }),
    [locale, setLocale, theme, setTheme, toggleTheme, t]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
