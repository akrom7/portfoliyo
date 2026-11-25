'use client';

import Link from 'next/link';
import { Github, Linkedin, Mail, Send, Phone } from 'lucide-react';
import { useProfile } from '@/lib/hooks';
import { useI18n } from '@/lib/i18n-context';
import { Container } from './primitives';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';

export function Footer() {
  const { t } = useI18n();
  const { profile } = useProfile();

  return (
    <footer className="mt-24 border-t bg-muted/30">
      <Container className="flex flex-col items-center justify-between gap-6 py-10 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="text-sm text-muted-foreground">
            {t('footer.copyright')}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {profile?.github && (
            <Link href={profile.github} target="_blank" rel="noopener noreferrer" aria-label={t('contact.github')} className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground">
              <Github className="h-5 w-5" />
            </Link>
          )}
          <Link href="https://www.linkedin.com/in/akrom-abdurakhmatov" target="_blank" rel="noopener noreferrer" aria-label={t('contact.linkedin')} className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground">
            <Linkedin className="h-5 w-5" />
          </Link>
          {profile?.telegram && (
            <Link href={profile.telegram} target="_blank" rel="noopener noreferrer" aria-label={t('contact.telegram')} className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground">
              <Send className="h-5 w-5" />
            </Link>
          )}
          {profile?.email && (
            <Link href={`mailto:${profile.email}`} aria-label={t('contact.emailMe')} className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground">
              <Mail className="h-5 w-5" />
            </Link>
          )}
          {profile?.phone && (
            <Link href={`tel:${profile.phone}`} aria-label={t('contact.callMe')} className="rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground">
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
