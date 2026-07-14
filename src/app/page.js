import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import About from '../components/sections/About';
import Projects from '../components/sections/Projects';
import Contact from '../components/sections/Contact';
import ScrollToTop from '../components/ScrollToTop';
import Experience from '../components/sections/Experience';
import Skills from '../components/sections/Skills';
import Certificate from '../components/sections/Certificate';
import FadeIn, { FadeInStagger, FadeInItem } from '../components/FadeIn';

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        {/* Hero animates itself internally */}
        <Hero />

        {/* About slides up once */}
        <FadeIn as="section" direction="up">
          <About />
        </FadeIn>

        {/* Experience slides up once */}
        <FadeIn as="section" direction="up" delay={0.05}>
          <Experience />
        </FadeIn>

        {/* Skills slides up once */}
        <FadeIn as="section" direction="up" delay={0.05}>
          <Skills />
        </FadeIn>

        {/* Projects stagger — move the per-card stagger inside Projects.jsx
            using FadeInStagger + FadeInItem for each ProjectCard */}
        <FadeInStagger stagger={0.12}>
          <FadeInItem direction="up">
            <Projects />
          </FadeInItem>
        </FadeInStagger>
        
        {/* Certificates stagger — move the per-card stagger inside Certificate.jsx*/}
        <FadeInStagger stagger={0.12}>
          <FadeInItem direction="up">
            <Certificate />
          </FadeInItem>
        </FadeInStagger>

        {/* Contact slides up once */}
        <FadeIn as="section" direction="up" delay={0.05}>
          <Contact />
        </FadeIn>
      </main>

      {/* Footer fades in subtly — no slide */}
      <FadeIn as="footer" direction="none" duration={0.4}>
        <Footer />
      </FadeIn>

      <ScrollToTop />
    </>
  );
}