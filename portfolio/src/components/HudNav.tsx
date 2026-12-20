import { useState } from 'react';
import { Pause, Play, Terminal, Menu, X } from 'lucide-react';
import './HudNav.css';

interface HudNavProps {
  activeSection: string;
  fxActive: boolean;
  onToggleFx: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_NODES = [
  { id: 'hero', code: '01', label: 'INIT' },
  { id: 'about', code: '02', label: 'DOSSIER' },
  { id: 'projects', code: '03', label: 'PAYLOADS' },
  { id: 'skills', code: '04', label: 'MATRIX' },
  { id: 'archive', code: '05', label: 'ARCHIVE' },
  { id: 'contact', code: '06', label: 'UPLINK' },
];

export function HudNav({
  activeSection,
  fxActive,
  onToggleFx,
  onNavigate,
}: HudNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLink = (id: string) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="hud-bar" role="banner">
      <div className="hud-inner">
        <a
          href="#hero"
          className="hud-brand"
          onClick={(e) => {
            e.preventDefault();
            handleLink('hero');
          }}
        >
          <span className="hud-emblem" aria-hidden="true">
            X
          </span>
          <span className="hud-brand-text">
            0xARYA <span className="hud-dim">// NODE_04</span>
          </span>
        </a>

        <nav className="hud-nav" aria-label="Primary sections">
          {NAV_NODES.map((node) => {
            const isActive = activeSection === node.id;
            return (
              <a
                key={node.id}
                href={`#${node.id}`}
                className={`hud-link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(node.id);
                }}
              >
                <span className="hud-link-code">{node.code}.</span>
                {node.label}
              </a>
            );
          })}
        </nav>

        <div className="hud-controls">
          <button
            type="button"
            className={`hud-fx-btn ${fxActive ? 'is-on' : 'is-paused'}`}
            onClick={onToggleFx}
            title={fxActive ? 'Pause background FX & animations' : 'Resume background FX & animations'}
          >
            {fxActive ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
            <span>{fxActive ? 'FX: LIVE' : 'FX: PAUSED'}</span>
          </button>

          <span className="hud-status-pill" aria-hidden="true">
            <Terminal size={12} />
            <span>ROOT</span>
          </span>

          <button
            type="button"
            className="hud-menu-toggle"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="hud-mobile-drawer" aria-label="Mobile sections">
          {NAV_NODES.map((node) => (
            <a
              key={node.id}
              href={`#${node.id}`}
              className={`hud-mobile-link ${activeSection === node.id ? 'is-active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                handleLink(node.id);
              }}
            >
              <span>[{node.code}]</span>
              <span>{node.label}</span>
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
