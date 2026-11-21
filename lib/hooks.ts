'use client';

// Real-time Firestore hooks with automatic initial fallback data.
// If Firebase is configured and has documents, it displays live data.
// Otherwise, it seamlessly renders initial portfolio content so the site
// is completely functional out of the box without errors.

import { useEffect, useState } from 'react';
import {
  collection,
  onSnapshot,
  query,
  doc,
  getDoc,
  orderBy,
  setDoc,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import type {
  Profile,
  Skill,
  Project,
  Experience,
  Certificate,
  Education,
  Testimonial,
  BlogPost,
  Message,
  SiteSettings,
} from './types';
import {
  initialProfile,
  initialSkills,
  initialProjects,
  initialExperience,
  initialEducation,
  initialCertificates,
  initialTestimonials,
} from './initial-data';

function useCollection<T>(name: string, fallback: T[] = [], orderField = 'order'): T[] {
  const [items, setItems] = useState<T[]>(fallback);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setItems(fallback);
      setLoading(false);
      return;
    }

    try {
      const q = query(collection(db, name), orderBy(orderField));
      const unsub = onSnapshot(
        q,
        (snap) => {
          if (!snap.empty) {
            const rows: T[] = snap.docs.map((d) => ({ id: d.id, ...(d.data() as object) }) as T);
            setItems(rows);
          } else {
            setItems(fallback);
          }
          setLoading(false);
        },
        () => {
          setItems(fallback);
          setLoading(false);
        }
      );
      return () => unsub();
    } catch {
      setItems(fallback);
      setLoading(false);
    }
  }, [name, orderField]);

  return items;
}

export function useSkills() { return useCollection<Skill>('skills', initialSkills); }
export function useProjects() { return useCollection<Project>('projects', initialProjects); }
export function useExperience() { return useCollection<Experience>('experience', initialExperience); }
export function useCertificates() { return useCollection<Certificate>('certificates', initialCertificates); }
export function useEducation() { return useCollection<Education>('education', initialEducation); }
export function useTestimonials() { return useCollection<Testimonial>('testimonials', initialTestimonials); }
export function useBlog() { return useCollection<BlogPost>('blog', [], 'date'); }
export function useMessages() { return useCollection<Message>('messages', [], 'createdAt'); }

export function useMessagesDesc(): Message[] {
  const items = useMessages();
  return [...items].sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));
}

// ---------- Profile (single doc) ----------
export function useProfile(): { profile: Profile | null; loading: boolean } {
  const [profile, setProfile] = useState<Profile | null>(initialProfile);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setProfile(initialProfile);
      setLoading(false);
      return;
    }

    try {
      const ref = doc(db, 'profile', 'main');
      const unsub = onSnapshot(
        ref,
        (snap) => {
          if (snap.exists()) setProfile({ id: snap.id, ...(snap.data() as object) } as Profile);
          else setProfile(initialProfile);
          setLoading(false);
        },
        () => {
          setProfile(initialProfile);
          setLoading(false);
        }
      );
      return () => unsub();
    } catch {
      setProfile(initialProfile);
      setLoading(false);
    }
  }, []);

  return { profile, loading };
}

// ---------- Settings (single doc) ----------
export function useSettings(): { settings: SiteSettings | null; loading: boolean } {
  const [settings, setSettings] = useState<SiteSettings | null>({
    id: 'main',
    accentColor: '#2563eb',
    defaultLanguage: 'uz',
    defaultTheme: 'light',
    manualSections: {},
    seoTitle: 'Akrom | Portfolio',
    seoDescription: 'Shaxsiy portfolyo sayti',
    iframeAllowlist: [],
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isFirebaseConfigured) return;

    try {
      const ref = doc(db, 'settings', 'main');
      const unsub = onSnapshot(
        ref,
        async (snap) => {
          if (snap.exists()) {
            setSettings({ id: snap.id, ...(snap.data() as object) } as SiteSettings);
          }
          setLoading(false);
        },
        () => setLoading(false)
      );
      return () => unsub();
    } catch {
      setLoading(false);
    }
  }, []);

  return { settings, loading };
}

export async function fetchProfileOnce(): Promise<Profile | null> {
  if (!isFirebaseConfigured) return initialProfile;
  try {
    const ref = doc(db, 'profile', 'main');
    const snap = await getDoc(ref);
    if (snap.exists()) return { id: snap.id, ...(snap.data() as object) } as Profile;
  } catch {}
  return initialProfile;
}
