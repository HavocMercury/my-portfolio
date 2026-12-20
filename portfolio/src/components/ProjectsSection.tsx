import { useState } from 'react';
import { ExternalLink, Github, Maximize2 } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolio';
import { CyberArt, CyberArtVariant } from './CyberArt';
import './ProjectsSection.css';

const ART_MAP: Record<string, CyberArtVariant> = {
  'netwatch-osint': 'netwatch',
  'cipher-shell': 'cipher',
  'halftone-engine': 'hacker-dossier',
  'phantom-auth': 'kernel',
};

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="projects-section" aria-labelledby="projects-heading">
      <div className="section-shell">
        <div className="section-header-row">
          <div>
            <span className="section-index-tag">[03] // DEPLOYED_PAYLOADS</span>
            <h2
              id="projects-heading"
              className="section-title-condensed glitch-text"
              data-text="SELECTED_WORKS"
            >
              SELECTED_WORKS
            </h2>
          </div>
          <p className="projects-subnote">
            // NON-STANDARD ARCHITECTURES // CLICK ANY PAYLOAD TO INSPECT PIPELINE
          </p>
        </div>

        <div className="projects-showcase-grid">
          {PROJECTS.map((project, index) => {
            const artVariant = ART_MAP[project.id] ?? 'netwatch';
            const isEven = index % 2 === 0;

            return (
              <article
                key={project.id}
                className={`project-showcase layout-${project.layoutVariant} accent-${project.accent} reveal-block rgb-hover-card`}
              >
                {/* Top Retro Window / Code Bar */}
                <div className="project-topbar">
                  <span className="project-code">{project.code}</span>
                  <div className="project-metrics-inline">
                    {project.metrics.map((m) => (
                      <span key={m.label} className="metric-chip">
                        {m.label}: <strong>{m.value}</strong>
                      </span>
                    ))}
                  </div>
                </div>

                <div className={`project-body-split ${isEven ? 'dir-normal' : 'dir-reverse'}`}>
                  <div className="project-art-pane">
                    <CyberArt variant={artVariant} />
                    <button
                      type="button"
                      className="project-inspect-overlay-btn"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Inspect ${project.title} architecture`}
                    >
                      <Maximize2 size={14} aria-hidden="true" />
                      <span>INSPECT_BLUEPRINT</span>
                    </button>
                  </div>

                  <div className="project-info-pane">
                    <h3 className="project-title">
                      <span className="stencil-bar-title">{project.title}</span>
                    </h3>
                    <p className="project-tagline">{project.tagline}</p>
                    <p className="project-desc">{project.description}</p>

                    <ul className="project-tech-list" aria-label="Technologies used">
                      {project.technologies.map((tech) => (
                        <li key={tech} className="project-tech-tag">
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <div className="project-links-row">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-link-btn is-primary"
                      >
                        <Github size={15} aria-hidden="true" />
                        <span>SOURCE_REPO</span>
                      </a>

                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="project-link-btn is-demo"
                        >
                          <ExternalLink size={15} aria-hidden="true" />
                          <span>LIVE_DEMO</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Interactive Blueprint Modal */}
      {selectedProject && (
        <div
          className="blueprint-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="blueprint-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="win95-window blueprint-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="win95-titlebar">
              <span>BLUEPRINT // {selectedProject.code}</span>
              <button
                type="button"
                className="win95-btn"
                onClick={() => setSelectedProject(null)}
                aria-label="Close blueprint modal"
              >
                X
              </button>
            </div>
            <div className="blueprint-modal-body">
              <h3 id="blueprint-title" className="blueprint-modal-title">
                {selectedProject.title}
              </h3>
              <p className="blueprint-arch-label">// ARCHITECTURE_PIPELINE</p>
              <pre className="blueprint-arch-code">{selectedProject.architectureNote}</pre>
              <p className="blueprint-desc">{selectedProject.description}</p>
              <div className="blueprint-footer">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link-btn is-primary"
                >
                  <Github size={15} aria-hidden="true" />
                  <span>OPEN_GITHUB</span>
                </a>
                {selectedProject.demoUrl && (
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link-btn is-demo"
                  >
                    <ExternalLink size={15} aria-hidden="true" />
                    <span>LAUNCH_DEMO</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
