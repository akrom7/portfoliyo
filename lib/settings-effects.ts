'use client';

// Applies the accent color from site settings to CSS variables.
// Called once settings load. Also applies default theme/language.

import { useEffect } from 'react';
import { useSettings } from './hooks';
import { useI18n } from './i18n-context';

export function useSettingsEffects() {
  const { settings, loading } = useSettings();
  const { setLocale, setTheme, locale, theme } = useI18n();

  // Apply accent color.
  useEffect(() => {
    if (loading || !settings?.accentColor) return;
    const hex = settings.accentColor;
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    const root = document.documentElement;
    root.style.setProperty('--accent-r', `${r}`);
    root.style.setProperty('--accent-g', `${g}`);
    root.style.setProperty('--accent-b', `${b}`);
    root.style.setProperty('--accent', `${r} ${g} ${b}`);
    // Also set primary to accent for a cohesive feel.
    root.style.setProperty('--primary', `${r} ${g} ${b}`);
  }, [loading, settings?.accentColor]);

  // On first load, if user has no saved pref, use site defaults.
  useEffect(() => {
    if (loading || !settings) return;
    const savedLocale = localStorage.getItem('portfolio-locale');
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (!savedLocale && settings.defaultLanguage) setLocale(settings.defaultLanguage);
    if (!savedTheme && settings.defaultTheme) setTheme(settings.defaultTheme);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading]);

  // Update favicon if set.
  useEffect(() => {
    if (settings?.faviconURL) {
      let link = document.querySelector("link[rel~='icon']") as HTMLLinkElement | null;
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
      }
      link.href = settings.faviconURL;
    }
  }, [settings?.faviconURL]);

  // Inject GA script if set.
  useEffect(() => {
    if (!settings?.googleAnalyticsId) return;
    if (document.getElementById('ga-script')) return;
    const s = document.createElement('script');
    s.id = 'ga-script';
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${settings.googleAnalyticsId}`;
    document.head.appendChild(s);
    const inline = document.createElement('script');
    inline.id = 'ga-inline';
    inline.innerHTML = `window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${settings.googleAnalyticsId}');`;
    document.head.appendChild(inline);
  }, [settings?.googleAnalyticsId]);

  return { settings, loading };
}
