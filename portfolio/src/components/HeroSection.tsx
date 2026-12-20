import { useEffect, useState } from 'react';
import { ArrowDownRight, Terminal } from 'lucide-react';
import { IDENTITY } from '../data/portfolio';
import { HeroCanvas } from './HeroCanvas';
import './HeroSection.css';

interface HeroSectionProps {
  fxActive: boolean;
  onEnterNetwork: () => void;
  onViewPayloads: () => void;
}

export function HeroSection({
  fxActive,
  onEnterNetwork,
  onViewPayloads,
}: HeroSectionProps) {
  const [bootIndex, setBootIndex] = useState(0);

  useEffect(() => {
    if (!fxActive) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const interval = window.setInterval(() => {
      setBootIndex((prev) => (prev + 1) % IDENTITY.bootLines.length);
    }, 2400);

    return () => window.clearInterval(interval);
  }, [fxActive]);

  return (
    <section id="hero" className="hero-section" aria-label="Introduction">
      <HeroCanvas fxActive={fxActive} />

      <div className="hero-content">
        {/* Top Terminal Status Strip */}
        <div className="hero-telemetry-row">
          <div className="hero-status-badge">
            <span className="hero-pulse-dot" aria-hidden="true" />
            <span>{IDENTITY.status}</span>
          </div>
          <div className="hero-boot-stream" aria-live="polite">
            <Terminal size={13} aria-hidden="true" />
            <span>{IDENTITY.bootLines[bootIndex]}</span>
          </div>
        </div>

        {/* Centerpiece: Watch Dogs 2 / DedSec Stencil Emblem + White Bar Cutout */}
        <div className="hero-centerpiece">
          <div className="hero-emblem-backdrop" aria-hidden="true">
            <svg viewBox="0 0 300 220" className="hero-x-svg">
              <path
                d="M35 20 L115 190 L150 118 L185 190 L265 20"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="18"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
              <path
                d="M32 18 L112 188 L147 116 L182 188 L262 18"
                fill="none"
                stroke="#6515FF"
                strokeWidth="5"
                opacity="0.75"
              />
            </svg>
          </div>

          <p className="hero-role-eyebrow">{IDENTITY.role}</p>

          <h1 className="hero-title-wrap">
            <span
              className="stencil-bar-title hero-main-title glitch-text"
              data-text={IDENTITY.fullName}
            >
              {IDENTITY.fullName}
            </span>
            <span className="hero-handle-tag">{IDENTITY.handle}</span>
          </h1>
        </div>

        {/* Bottom Split: Intro + Action Trigger */}
        <div className="hero-bottom-grid">
          <p className="hero-intro">{IDENTITY.heroIntro}</p>

          <div className="hero-actions">
            <button
              type="button"
              className="hero-enter-btn rgb-hover-card"
              onClick={onEnterNetwork}
            >
              <span>ENTER_NETWORK()</span>
              <ArrowDownRight size={18} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="hero-secondary-btn"
              onClick={onViewPayloads}
            >
              <span>INSPECT_PAYLOADS</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Warning / Protocol Strip */}
      <div className="hero-ticker" aria-hidden="true">
        <span>
          // DEDSEC_STYLE_ARCHIVE // {IDENTITY.location} // RUST + TYPESCRIPT + EBPF + WEBGL2 // ACCESS_GRANTED //
        </span>
      </div>
    </section>
  );
}
