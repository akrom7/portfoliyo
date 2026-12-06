'use client';

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Mail, Send, Phone } from 'lucide-react';
import { useProfile } from '@/lib/hooks';
import { useI18n } from '@/lib/i18n-context';
import { Container } from './primitives';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';

export function Footer() {
  const { t } = useI18n();
  const { profile } = useProfile();
  const [showScrollToTop, setShowScrollToTop] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      setShowScrollToTop(
        window.scrollY > 400 && !document.querySelector('[role="dialog"][aria-modal="true"]')
      );
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });

    const observer = new MutationObserver(updateVisibility);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('scroll', updateVisibility);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <footer className="mt-24 border-t bg-muted/30">
        <Container className="flex flex-col items-center justify-between gap-6 py-10 pb-24 sm:flex-row sm:pb-10">
          <div className="text-center sm:text-left">
            <p className="text-sm text-muted-foreground">
              {t('footer.copyright')}
            </p>
          </div>

          <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-2">
            <div className="flex flex-wrap items-center justify-center gap-1">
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
            </div>
            <div className="flex items-center gap-1 sm:ml-2">
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
          </div>
        </Container>
      </footer>

      <AnimatePresence>
        {showScrollToTop && (
          <motion.button
            type="button"
            aria-label={t('accessibility.scrollToTop')}
            title={t('accessibility.scrollToTop')}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            initial={{ opacity: 0, scale: 0.8, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            whileHover={{ scale: 1.06, y: -2 }}
            whileTap={{ scale: 0.94 }}
            className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-accent/20 bg-accent text-accent-foreground shadow-lg transition-shadow hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            <ArrowUp className="h-5 w-5" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
