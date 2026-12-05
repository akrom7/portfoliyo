'use client';

import { useState } from 'react';
import { Send, Mail, Phone, Github, Linkedin, Loader2, CheckCircle2 } from 'lucide-react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { useI18n } from '@/lib/i18n-context';
import { useProfile } from '@/lib/hooks';
import { db } from '@/lib/firebase';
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
      await addDoc(collection(db, 'messages'), {
        name: form.name,
        email: form.email,
        subject: form.subject,
        body: form.body,
        read: false,
        createdAt: serverTimestamp(),
      });
      setStatus('sent');
      setForm({ name: '', email: '', subject: '', body: '' });
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setStatus('error');
    }
  };

  const directButtons = [
    profile?.telegram && { href: profile.telegram, label: t('contact.telegram'), Icon: Send },
    { href: 'https://www.linkedin.com/in/akrom-abdurakhmatov', label: t('contact.linkedin'), Icon: Linkedin },
    profile?.github && { href: profile.github, label: t('contact.github'), Icon: Github },
    profile?.email && { href: `mailto:${profile.email}`, label: t('contact.emailMe'), Icon: Mail },
    profile?.phone && { href: `tel:${profile.phone}`, label: t('contact.callMe'), Icon: Phone },
  ].filter(Boolean) as { href: string; label: string; Icon: typeof Mail }[];

  return (
    <section id="contact" className="py-20">
      <Container>
        <SectionHeading eyebrow={t('nav.contact')} title={t('contact.title')} subtitle={t('contact.subtitle')} />
        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal>
            <form onSubmit={submit} className="space-y-4 rounded-2xl border bg-card p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="name">{t('contact.name')}</Label>
                  <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="email">{t('contact.email')}</Label>
                  <Input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="subject">{t('contact.subject')}</Label>
                <Input id="subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="message">{t('contact.message')}</Label>
                <Textarea id="message" value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} rows={5} required />
              </div>
              <Button type="submit" disabled={status === 'sending'} className="w-full">
                {status === 'sending' ? (
                  <><Loader2 className="mr-1 h-4 w-4 animate-spin" /> {t('contact.sending')}</>
                ) : (
                  <><Send className="mr-1 h-4 w-4" /> {t('contact.send')}</>
                )}
              </Button>
              {status === 'sent' && (
                <p className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400">
                  <CheckCircle2 className="h-4 w-4" /> {t('contact.success')}
                </p>
              )}
              {status === 'error' && <p className="text-sm text-destructive">{t('contact.error')}</p>}
            </form>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex flex-col justify-center gap-3 rounded-2xl border bg-card p-6">
              {directButtons.length > 0 && (
                <p className="font-display text-lg font-bold text-foreground">{t('contact.reachDirectly')}</p>
              )}
              {directButtons.map(({ href, label, Icon }) => (
                <div key={label} className="group">
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="h-[62px] w-full justify-start rounded-2xl border-border px-4 text-foreground transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground"
                  >
                    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}>
                      <span className="mr-3 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent transition-colors group-hover:bg-white/15 group-hover:text-accent-foreground">
                        <Icon className="h-4 w-4" />
                      </span>
                      {label}
                    </a>
                  </Button>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
