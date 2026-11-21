'use client';

import Link from 'next/link';
import { Github, Linkedin, Mail, Send, Phone } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';
import { useProfile, useSettings } from '@/lib/hooks';
import { tr } from '@/lib/i18n';
import { Container } from './primitives';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';

export function Footer() {
  const { t, locale } = useI18n();
  const { profile } = useProfile();
  const { settings } = useSettings();

  const name = tr(profile?.name, locale);
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t bg-muted/30">
      <Container className="flex flex-col items-center justify-between gap-6 py-10 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display text-base font-semibold">{name || t('site.name')}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            &copy; {year} {name}. {t('footer.rights')}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">{t('footer.builtWith')}</p>
        </div>

        <div className="flex items-center gap-2">
          {profile?.github && (
            <Link href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground">
              <Github className="h-5 w-5" />
            </Link>
          )}
          {profile?.linkedin && (
            <Link href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground">
              <Linkedin className="h-5 w-5" />
            </Link>
          )}
          {profile?.telegram && (
            <Link href={profile.telegram} target="_blank" rel="noreferrer" aria-label="Telegram" className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground">
              <Send className="h-5 w-5" />
            </Link>
          )}
          {profile?.email && (
            <Link href={`mailto:${profile.email}`} aria-label="Email" className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground">
              <Mail className="h-5 w-5" />
            </Link>
          )}
          {profile?.phone && (
            <Link href={`tel:${profile.phone}`} aria-label="Phone" className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground">
              <Phone className="h-5 w-5" />
            </Link>
          )}
          <div className="ml-2 flex items-center gap-1">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </Container>
    </footer>
  );
}
