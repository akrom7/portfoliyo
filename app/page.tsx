import { Header } from '@/components/site/Header';
import { Hero } from '@/components/site/Hero';
import { About } from '@/components/site/About';
import { Skills } from '@/components/site/Skills';
import { Projects } from '@/components/site/Projects';
import { Experience } from '@/components/site/Experience';
import { Education } from '@/components/site/Education';
import { Certificates } from '@/components/site/Certificates';
import { Testimonials } from '@/components/site/Testimonials';
import { Contact } from '@/components/site/Contact';
import { Footer } from '@/components/site/Footer';

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certificates />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
