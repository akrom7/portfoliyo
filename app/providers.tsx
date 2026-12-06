'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { I18nProvider } from '@/lib/i18n-context';
import { AuthProvider } from '@/lib/auth-context';
import { Toaster } from '@/components/ui/toaster';

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      anchors: { duration: 0, lerp: 0.1 },
      duration: 1.5,
      lerp: 0.1,
      smoothWheel: true,
    });

    return () => lenis.destroy();
  }, []);

  return (
    <I18nProvider>
      <AuthProvider>
        {children}
        <Toaster />
      </AuthProvider>
    </I18nProvider>
  );
}
