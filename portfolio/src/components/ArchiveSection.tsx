import { ARCHIVE_PACKETS } from '../data/portfolio';
import './ArchiveSection.css';

export function ArchiveSection() {
  return (
    <section id="archive" className="archive-section" aria-labelledby="archive-heading">
      <div className="section-shell">
        <div className="section-header-row">
          <div>
            <span className="section-index-tag">[05] // SIGNAL_LOG</span>
            <h2
              id="archive-heading"
              className="section-title-condensed glitch-text"
              data-text="EXPERIENCE_&_CERTS"
            >
              EXPERIENCE_&_CERTS
            </h2>
          </div>
          <span className="torn-ribbon">INTERCEPTED_PACKETS</span>
        </div>

        <div className="archive-timeline">
          {ARCHIVE_PACKETS.map((pkt, idx) => (
            <article
              key={pkt.id}
              className={`archive-packet accent-${pkt.accent} ${idx % 2 === 1 ? 'is-offset' : ''} reveal-block rgb-hover-card`}
            >
              <header className="packet-header">
                <span className="packet-code">{pkt.packetCode}</span>
                <span className="packet-type">{pkt.type}</span>
                <time className="packet-time">{pkt.timestamp}</time>
              </header>

              <h3 className="packet-title">{pkt.title}</h3>
              <div className="packet-org">{pkt.org}</div>
              <p className="packet-summary">{pkt.summary}</p>

              <div className="packet-tags">
                {pkt.tags.map((tag) => (
                  <span key={tag} className="packet-tag">
                    #{tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
