import { useEffect, useMemo, useState } from 'react';
import { Terminal } from 'lucide-react';
import { SKILLS, SkillNode } from '../data/portfolio';
import './SkillsSection.css';

type SkillFilter = 'ALL' | SkillNode['category'];

export function SkillsSection() {
  const [category, setCategory] = useState<SkillFilter>('ALL');
  const [query, setQuery] = useState('');
  const [activeSkill, setActiveSkill] = useState<SkillNode>(SKILLS[0]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SKILLS.filter((skill) => {
      const catMatch = category === 'ALL' || skill.category === category;
      const textMatch =
        !q ||
        skill.name.toLowerCase().includes(q) ||
        skill.context.toLowerCase().includes(q) ||
        skill.tier.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [category, query]);

  useEffect(() => {
    if (filtered.length > 0 && !filtered.some((s) => s.name === activeSkill.name)) {
      setActiveSkill(filtered[0]);
    }
  }, [filtered, activeSkill.name]);

  return (
    <section id="skills" className="skills-section" aria-labelledby="skills-heading">
      <div className="section-shell">
        <div className="section-header-row">
          <div>
            <span className="section-index-tag">[04] // CAPABILITY_MATRIX</span>
            <h2
              id="skills-heading"
              className="section-title-condensed glitch-text"
              data-text="ARSENAL_&_STACK"
            >
              ARSENAL_&_STACK
            </h2>
          </div>
          <span className="skills-legend">
            <span className="legend-dot is-core" /> CORE
            <span className="legend-dot is-active" /> ACTIVE
            <span className="legend-dot is-exploring" /> EXPLORING
          </span>
        </div>

        {/* Interactive CLI Filter + Live Node Inspector */}
        <div className="skills-cli-bar win95-window reveal-block">
          <div className="win95-titlebar">
            <span>C:\SYSTEM\MATRIX\SKILL_GREP.exe</span>
            <span className="win95-controls" aria-hidden="true">
              <span className="win95-btn">_</span>
              <span className="win95-btn">X</span>
            </span>
          </div>

          <div className="skills-cli-inner">
            <label className="skills-input-wrap" htmlFor="skill-grep-input">
              <Terminal size={15} aria-hidden="true" className="cli-prompt-icon" />
              <span className="cli-prompt-text">grep -i</span>
              <input
                id="skill-grep-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="rust, ebpf, glsl, react..."
                className="skills-grep-input"
              />
            </label>

            <div className="skills-cat-tabs" role="tablist" aria-label="Skill categories">
              {(['ALL', 'LANGUAGES', 'FRAMEWORKS', 'SYSTEMS_&_TOOLS'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={category === cat}
                  className={`skills-cat-btn ${category === cat ? 'is-active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Active Node Inspector Strip */}
          <div className="skills-inspector" aria-live="polite">
            <div className="inspector-left">
              <span className="inspector-tag">SELECTED_NODE // {activeSkill.name}</span>
              <p className="inspector-context">{activeSkill.context}</p>
            </div>
            <code className="inspector-cmd">$ {activeSkill.commandHint}</code>
          </div>
        </div>

        {/* Tactile Node Grid (Zero Progress Bars) */}
        <div className="skills-node-grid reveal-block">
          {filtered.length === 0 ? (
            <div className="skills-empty">
              NO_MATCHES_FOUND // TRY CLEARING FILTER &quot;{query}&quot;
            </div>
          ) : (
            filtered.map((skill) => {
              const isSelected = activeSkill.name === skill.name;
              const tierClass = `tier-${skill.tier.toLowerCase()}`;
              return (
                <button
                  key={skill.name}
                  type="button"
                  className={`skill-node-card ${tierClass} ${isSelected ? 'is-selected' : ''} rgb-hover-card`}
                  onClick={() => setActiveSkill(skill)}
                >
                  <div className="skill-node-top">
                    <span className="skill-tier-badge">{skill.tier}</span>
                    <span className="skill-cat-mini">{skill.category}</span>
                  </div>
                  <div className="skill-node-name">{skill.name}</div>
                  <div className="skill-node-hint">$ {skill.commandHint}</div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
