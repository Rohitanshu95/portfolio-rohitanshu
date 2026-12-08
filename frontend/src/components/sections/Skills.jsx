import React from 'react';
import SectionHeader from '../common/SectionHeader';

const INNER_RING = [
  { label: 'Python', angle: 120, dot: '#3b82f6' },
  { label: 'SQL', angle: 240, dot: '#f43f5e' },
  { label: 'React', angle: 0, dot: '#38bdf8' }
];

const MID_RING = [
  { label: 'FastAPI', angle: 45, dot: '#34d399' },
  { label: 'LangGraph', angle: 135, dot: '#3b82f6' },
  { label: 'Vector DBs', angle: 225, dot: '#f43f5e' },
  { label: 'RAG', angle: 315, dot: '#a855f7' }
];

const OUTER_RING = [
  { label: 'Gemini API', angle: 20, dot: '#3b82f6' },
  { label: 'OpenAI API', angle: 92, dot: '#f43f5e' },
  { label: 'Ollama', angle: 164, dot: '#fbbf24' },
  { label: 'Docker', angle: 236, dot: '#38bdf8' },
  { label: 'Git / Cloud', angle: 308, dot: '#f43f5e' }
];

function OrbitRing({ ringClass, radiusVar, nodes, reverse = false }) {
  return (
    <div className={`bento-orbit-spinner ${ringClass} ${reverse ? 'orbit-reverse' : ''}`}>
      <div className="bento-orbit-circle" />
      {nodes.map((node, idx) => (
        <div
          key={idx}
          className="bento-orbit-slot"
          style={{
            transform: `rotateZ(${node.angle}deg) translateY(calc(-1 * ${radiusVar}))`
          }}
        >
          <div
            className="bento-orbit-billboard"
            style={{ transform: `rotateZ(${-node.angle}deg)` }}
          >
            <div className={`bento-orbit-counter ${reverse ? 'orbit-counter-reverse' : ''}`}>
              <div className="bento-orbit-pill">
                <span className="bento-pill-dot" style={{ backgroundColor: node.dot }} />
                <span>{node.label}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Skills({ skills = [] }) {
  return (
    <section className="bento-section-wrap" id="skills">
      <div className="container">
        <div className="bento-section-card bento-skills-card">
          <div className="bento-card-glow-blue" aria-hidden="true" />
          <div className="bento-card-glow-red" aria-hidden="true" />

          {/* Header + Orbital Legend */}
          <div className="bento-skills-header-row">
            <SectionHeader
              num="03"
              eyebrow="TECHNICAL ARSENAL"
              title="Engineering Stack"
            />
            <div className="bento-orbit-legend" aria-hidden="true">
              <span>inner · core &amp; languages</span>
              <span>middle · ai &amp; frameworks</span>
              <span>outer · llms &amp; infra</span>
            </div>
          </div>

          {/* Live Moving Concentric Elliptical Orbit (Visible on Mobile & Desktop) */}
          <div className="bento-orbit-stage" aria-hidden="true">
            <div className="bento-orbit-scale-box">
              <div className="bento-orbit-tilt">
                <OrbitRing
                  ringClass="orbit-ring-outer"
                  radiusVar="var(--r-outer)"
                  nodes={OUTER_RING}
                />
                <OrbitRing
                  ringClass="orbit-ring-mid"
                  radiusVar="var(--r-mid)"
                  nodes={MID_RING}
                  reverse
                />
                <OrbitRing
                  ringClass="orbit-ring-inner"
                  radiusVar="var(--r-inner)"
                  nodes={INNER_RING}
                />
              </div>

              {/* Center Glowing </> Core */}
              <div className="bento-orbit-core">
                <span>&lt;/&gt;</span>
              </div>
            </div>
          </div>

          {/* Categorized Tech Matrix */}
          <div className="bento-toolkit-matrix">
            {skills.map((cat, idx) => {
              const isBlue = idx % 2 === 0;
              return (
                <div key={idx} className="bento-toolkit-group">
                  <div className="bento-toolkit-cat-head">
                    <span
                      className="bento-cat-dot"
                      style={{ backgroundColor: isBlue ? '#3b82f6' : '#f43f5e' }}
                    />
                    <span className="bento-cat-title">{cat.category}</span>
                  </div>

                  <div className="bento-toolkit-pills">
                    {(cat.skills || []).map((skill, sIdx) => (
                      <span key={sIdx} className="bento-tech-pill">
                        <span
                          className="bento-pill-dot"
                          style={{
                            backgroundColor:
                              skill.dotColor === 'primary'
                                ? '#3b82f6'
                                : skill.dotColor === 'tertiary'
                                  ? '#f43f5e'
                                  : '#38bdf8'
                          }}
                        />
                        <span>{skill.name}</span>
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
