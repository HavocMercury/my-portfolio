import { useCallback, useEffect, useState } from 'react';
import { HudNav } from './components/HudNav';
import { CustomCursor } from './components/CustomCursor';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ArchiveSection } from './components/ArchiveSection';
import { ContactSection } from './components/ContactSection';

const SECTION_IDS = ['hero', 'about', 'projects', 'skills', 'archive', 'contact'];

export function App() {
  const [fxActive, setFxActive] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const [wipeActive, setWipeActive] = useState(false);

  // Sync data-fx attribute on root for CSS motion rules
  useEffect(() => {
    document.documentElement.setAttribute('data-fx', fxActive ? 'active' : 'paused');
  }, [fxActive]);

  // Track active section + trigger scroll-reveal blocks
  useEffect(() => {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -60px 0px', threshold: 0.08 }
    );

    document.querySelectorAll('.reveal-block').forEach((el) => {
      revealObserver.observe(el);
    });

    return () => {
      sectionObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  const navigateTo = useCallback(
    (sectionId: string) => {
      const target = document.getElementById(sectionId);
      if (!target) return;

      if (fxActive) {
        setWipeActive(true);
        window.setTimeout(() => setWipeActive(false), 300);
      }

      target.scrollIntoView({ behavior: fxActive ? 'smooth' : 'auto', block: 'start' });
    },
    [fxActive]
  );

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <CustomCursor fxActive={fxActive} />
      <div className="crt-scanlines" aria-hidden="true" />
      <div className="analog-noise" aria-hidden="true" />
      <div
        className={`glitch-wipe-overlay ${wipeActive ? 'is-active' : ''}`}
        aria-hidden="true"
      />

      <HudNav
        activeSection={activeSection}
        fxActive={fxActive}
        onToggleFx={() => setFxActive((prev) => !prev)}
        onNavigate={navigateTo}
      />

      <main id="main-content">
        <HeroSection
          fxActive={fxActive}
          onEnterNetwork={() => navigateTo('about')}
          onViewPayloads={() => navigateTo('projects')}
        />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ArchiveSection />
        <ContactSection />
      </main>

      <footer
        style={{
          borderTop: '2px solid var(--white)',
          background: '#050505',
          padding: '1.35rem 1.5rem',
          textAlign: 'center',
          fontFamily: 'var(--font-tech)',
          fontSize: '0.74rem',
          letterSpacing: '0.14em',
          color: 'var(--gray-muted)',
        }}
      >
        <span>
          // 0xARYA // UNDERGROUND_CS_PORTFOLIO //{' '}
          <span style={{ color: 'var(--green)' }}>END_OF_TRANSMISSION</span> //
        </span>
      </footer>
    </>
  );
}

export default App;
