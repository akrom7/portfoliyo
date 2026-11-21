'use client';

import { useState } from 'react';
import { Send, Mail, Phone, Github, MapPin, Loader2, CheckCircle2, MessageCircle } from 'lucide-react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { useI18n } from '@/lib/i18n-context';
import { useProfile } from '@/lib/hooks';
import { db, isFirebaseConfigured } from '@/lib/firebase';
import { Container, Reveal, SectionHeading } from './primitives';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

export function Contact() {
  const { t } = useI18n();
  const { profile } = useProfile();
  const [form, setForm] = useState({ name: '', email: '', subject: '', body: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.body) return;
    setStatus('sending');

    try {
      if (isFirebaseConfigured) {
        await addDoc(collection(db, 'messages'), {
          name: form.name,
          email: form.email,
          subject: form.subject,
          body: form.body,
          read: false,
          createdAt: serverTimestamp(),
        });
      } else {
        // Fallback simulation when Firebase credentials aren't active yet
        await new Promise((resolve) => setTimeout(resolve, 600));
      }
      setStatus('sent');
      setForm({ name: '', email: '', subject: '', body: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  const contactItems = [
    {
      href: 'https://t.me/akrom',
      label: 'Telegram: @akrom',
      sublabel: 'Tezkor xabar yozish',
      Icon: MessageCircle,
      external: true,
    },
    {
      href: 'https://github.com/Akrom7',
      label: 'GitHub: Akrom7',
      sublabel: 'Loyihalar va kodlar ombori',
      Icon: Github,
      external: true,
    },
    {
      href: 'mailto:akrom0055@mail.ru',
      label: 'Email: akrom0055@mail.ru',
      sublabel: 'Rasmiy takliflar va xatlar uchun',
      Icon: Mail,
      external: false,
    },
    {
      href: 'tel:+998919007790',
      label: '+998 (91) 900-77-90',
      sublabel: 'To‘g‘ridan-to‘g‘ri qo‘ng‘iroq',
      Icon: Phone,
      external: false,
    },
  ];

  return (
    <section id="contact" className="py-20 bg-muted/10">
      <Container>
        <SectionHeading eyebrow={t('nav.contact')} title={t('contact.title')} subtitle={t('contact.subtitle')} />
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
            {/* Contact Form */}
            <form onSubmit={submit} className="space-y-4 rounded-3xl border bg-card p-6 sm:p-8 shadow-sm">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="name">{t('contact.name')}</Label>
                  <Input
                    id="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Ismingiz"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="email">{t('contact.email')}</Label>
                  <Input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="example@mail.ru"
                    required
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="subject">{t('contact.subject')}</Label>
                <Input
                  id="subject"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Xat mavzusi (masalan: Hamkorlik taklifi)"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="message">{t('contact.message')}</Label>
                <Textarea
                  id="message"
                  value={form.body}
                  onChange={(e) => setForm({ ...form, body: e.target.value })}
                  rows={4}
                  placeholder="Xabaringizni bu yerga yozing..."
                  required
                />
              </div>
              <Button type="submit" disabled={status === 'sending'} size="lg" className="w-full">
                {status === 'sending' ? (
                  <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> {t('contact.sending')}</>
                ) : (
                  <><Send className="mr-2 h-4 w-4" /> {t('contact.send')}</>
                )}
              </Button>
              {status === 'sent' && (
                <div className="flex items-center gap-2 rounded-xl bg-green-500/10 p-3 text-sm text-green-700 dark:text-green-400 border border-green-500/20">
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  <span>{t('contact.success')} Tez orada siz bilan bog‘lanaman.</span>
                </div>
              )}
              {status === 'error' && (
                <p className="text-sm text-destructive">{t('contact.error')}</p>
              )}
            </form>

            {/* Direct Contact Buttons & Info */}
            <div className="flex flex-col gap-4">
              {/* Location Card */}
              <div className="flex items-start gap-3.5 rounded-2xl border bg-card p-4 sm:p-5 shadow-sm">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Manzil & Ish formati</p>
                  <p className="mt-0.5 font-medium text-foreground text-sm sm:text-base">
                    {profile?.location || 'O‘zbekiston (Toshkent / masofaviy hamkorlik uchun ochiq)'}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {contactItems.map(({ href, label, sublabel, Icon, external }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="group flex items-center justify-between rounded-2xl border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md hover:border-accent/40"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-muted/60 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-sm sm:text-base text-foreground truncate">{label}</p>
                        <p className="text-xs text-muted-foreground truncate">{sublabel}</p>
                      </div>
                    </div>
                    <span className="text-xs font-medium text-accent opacity-0 group-hover:opacity-100 transition-opacity ml-2 shrink-0">
                      Ochish &rarr;
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
