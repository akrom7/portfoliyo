'use client';

// Theme toggle button.

import { Moon, Sun } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';
import { Button } from '@/components/ui/button';

export function ThemeToggle() {
  const { theme, toggleTheme, t } = useI18n();
  return (
    <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label={t('theme.toggle')}>
      {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </Button>
  );
}
