import { Header } from '@/components/site/Header';
import { Hero } from '@/components/site/Hero';
import { About } from '@/components/site/About';
import { Skills } from '@/components/site/Skills';
import { Projects } from '@/components/site/Projects';
import { Experience } from '@/components/site/Experience';
import { Education } from '@/components/site/Education';
import { Certificates } from '@/components/site/Certificates';
import { Contact } from '@/components/site/Contact';
import { Footer } from '@/components/site/Footer';

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Header />
      <main className="public-site flex-1">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
