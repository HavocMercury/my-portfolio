import { useState } from 'react';
import { ShieldAlert, Cpu, Compass, TerminalSquare } from 'lucide-react';
import { DOSSIER } from '../data/portfolio';
import { CyberArt } from './CyberArt';
import './AboutSection.css';

type DossierTab = 'ALL' | 'BACKGROUND' | 'INTERESTS' | 'TECHNICAL' | 'LEARNING';

export function AboutSection() {
  const [activeTab, setActiveTab] = useState<DossierTab>('ALL');

  const blocks = [
    {
      key: 'BACKGROUND' as const,
      code: '01 // ORIGIN',
      title: 'BACKGROUND',
      accent: 'violet',
      icon: TerminalSquare,
      body: DOSSIER.background,
    },
    {
      key: 'INTERESTS' as const,
      code: '02 // RESEARCH',
      title: 'CS_&_DEV_INTERESTS',
      accent: 'cyan',
      icon: Compass,
      body: DOSSIER.csInterests,
    },
    {
      key: 'TECHNICAL' as const,
      code: '03 // EXECUTION',
      title: 'TECHNICAL_FOCUS',
      accent: 'magenta',
      icon: Cpu,
      body: DOSSIER.technicalFocus,
    },
    {
      key: 'LEARNING' as const,
      code: '04 // ACTIVE_THREAD',
      title: 'LEARNING_JOURNEY',
      accent: 'green',
      icon: ShieldAlert,
      body: DOSSIER.learningJourney,
    },
  ];

  const visibleBlocks =
    activeTab === 'ALL' ? blocks : blocks.filter((b) => b.key === activeTab);

  return (
    <section id="about" className="about-section" aria-labelledby="about-heading">
      <div className="section-shell">
        <div className="section-header-row">
          <div>
            <span className="section-index-tag">[02] // DIGITAL_DOSSIER</span>
            <h2 id="about-heading" className="section-title-condensed glitch-text" data-text="WHO_IS_0xARYA">
              WHO_IS_0xARYA
            </h2>
          </div>
          <span className="torn-ribbon">{DOSSIER.clearance}</span>
        </div>

        <div className="dossier-grid">
          {/* Left: Win95 Window Portrait + Telemetry */}
          <div className="dossier-visual-col reveal-block">
            <div className="win95-window">
              <div className="win95-titlebar">
                <span>{DOSSIER.windowPath}</span>
                <span className="win95-controls" aria-hidden="true">
                  <span className="win95-btn">_</span>
                  <span className="win95-btn">[]</span>
                  <span className="win95-btn">X</span>
                </span>
              </div>

              <div className="dossier-art-frame">
                <CyberArt variant="hacker-dossier" />
              </div>

              <div className="dossier-telemetry-list">
                {DOSSIER.telemetry.map((item) => (
                  <div key={item.key} className="telemetry-row">
                    <span className="telemetry-key">{item.key}</span>
                    <span className="telemetry-val">{item.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Interactive Dossier Modules */}
          <div className="dossier-data-col reveal-block">
            <div className="dossier-tabs" role="tablist" aria-label="Dossier filter">
              {(['ALL', 'BACKGROUND', 'INTERESTS', 'TECHNICAL', 'LEARNING'] as const).map(
                (tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab}
                    className={`dossier-tab-btn ${activeTab === tab ? 'is-active' : ''}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab === 'ALL' ? 'ALL_FILES' : tab}
                  </button>
                )
              )}
            </div>

            <div className="dossier-cards-stack">
              {visibleBlocks.map((block) => {
                const Icon = block.icon;
                return (
                  <article
                    key={block.key}
                    className={`dossier-module accent-${block.accent} rgb-hover-card`}
                  >
                    <header className="dossier-module-head">
                      <span className="dossier-module-code">{block.code}</span>
                      <Icon size={16} aria-hidden="true" />
                    </header>
                    <h3 className="dossier-module-title">{block.title}</h3>
                    <p className="dossier-module-body">{block.body}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
