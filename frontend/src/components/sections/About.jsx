import React from 'react';
import SectionHeader from '../common/SectionHeader';

const CAPABILITIES = [
  {
    icon: 'hub',
    accent: 'blue',
    title: 'AI workflows & autonomous agents',
    subtitle: 'LangGraph, OpenAI, Gemini & multi-agent orchestration loops'
  },
  {
    icon: 'database',
    accent: 'red',
    title: 'Production RAG & vector search',
    subtitle: 'Context-aware retrieval pipelines with deterministic evaluation'
  },
  {
    icon: 'bolt',
    accent: 'blue',
    title: 'Low-latency LLM APIs & serving',
    subtitle: 'FastAPI async backends, streaming TTFT & Ollama local inference'
  },
  {
    icon: 'code_blocks',
    accent: 'red',
    title: 'Full-stack AI web applications',
    subtitle: 'React, Node/Python APIs & scalable cloud-native deployments'
  }
];

export default function About({ profile }) {
  const bioParagraphs = profile?.aboutBio || [
    'AI Engineer with 1+ year of hands-on experience in Python, FastAPI, React, and Generative AI, building scalable AI apps with LLMs, RAG, vector databases, prompt engineering, and autonomous agents.',
    'B.Tech in Computer Science and Engineering from GIET, Bhubaneswar (2022–2026, CGPA: 8.12). Focused on deterministic evaluation over vibecoding.'
  ];

  const metrics = profile?.metrics || [
    { title: 'Production Experience', value: '1+ Yrs', description: 'End-to-end GenAI apps', icon: 'terminal' },
    { title: 'Commercial Delivery', value: '5', description: 'Internships & client builds', icon: 'work_history' },
    { title: 'Hackathon Podiums', value: '4', description: 'Rapid AI prototyping', icon: 'emoji_events' }
  ];

  return (
    <section className="bento-section-wrap" id="about">
      <div className="container">
        <div className="bento-section-card bento-about-card">
          <div className="bento-card-glow-blue" aria-hidden="true" />
          <div className="bento-card-glow-red" aria-hidden="true" />

          <div className="bento-about-grid">
            {/* Left Column: — 01 · WHAT I DO — What I build */}
            <div className="bento-about-left">
              <SectionHeader
                num="01"
                eyebrow="WHAT I DO"
                title="My Solutions"
              />

              <div className="bento-capabilities-list">
                {CAPABILITIES.map((item, idx) => (
                  <div key={idx} className="bento-capability-row">
                    <div className={`bento-cap-icon bento-cap-icon-${item.accent}`}>
                      <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
                        {item.icon}
                      </span>
                    </div>
                    <div className="bento-cap-text">
                      <h3 className="bento-cap-title">{item.title}</h3>
                      <p className="bento-cap-sub">{item.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Nested Focus Card (— 02 · ENGINEERING FOCUS) */}
            <div className="bento-nested-card">
              <div className="bento-nested-top">
                <div className="bento-eyebrow">
                  <span className="bento-eyebrow-dash" aria-hidden="true" />
                  <span className="bento-eyebrow-text">02 · ENGINEERING FOCUS</span>
                </div>
                <span className="bento-nested-counter">02 / 03</span>
              </div>

              {/* Live AI Pipeline Visual */}
              <div className="bento-pipeline-visual" aria-hidden="true">
                <div className="bento-pipeline-header">
                  <span className="bento-pipeline-status">
                    <span className="bento-pipeline-dot" />
                    <span>AGENTIC PIPELINE · ACTIVE</span>
                  </span>
                  <span className="bento-pipeline-latency">LOW-LATENCY</span>
                </div>

                <div className="bento-pipeline-nodes">
                  <div className="bento-pnode bento-pnode-blue">
                    <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>search</span>
                    <span>Vector RAG</span>
                  </div>
                  <div className="bento-pwire">
                    <span className="bento-pwire-pulse" />
                  </div>
                  <div className="bento-pnode bento-pnode-purple">
                    <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>account_tree</span>
                    <span>LangGraph</span>
                  </div>
                  <div className="bento-pwire">
                    <span className="bento-pwire-pulse bento-pwire-pulse-delay" />
                  </div>
                  <div className="bento-pnode bento-pnode-red">
                    <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>verified</span>
                    <span>Eval Gate</span>
                  </div>
                </div>
              </div>

              <h3 className="bento-nested-title">
                <span className="bento-title-main">Deterministic AI </span>
                <span className="bento-title-accent">Systems</span>
              </h3>
              <p className="bento-nested-desc">
                {bioParagraphs[0]}
              </p>

              {/* Compact Metrics Row */}
              <div className="bento-mini-metrics">
                {metrics.map((m, idx) => (
                  <div key={idx} className="bento-mini-metric-item">
                    <span className="bento-mini-metric-val">{m.value}</span>
                    <span className="bento-mini-metric-lbl">
                      {m.title === 'Production Experience'
                        ? 'Experience'
                        : m.title === 'Commercial Engagement'
                          ? 'Deliveries'
                          : m.title === 'Competitive Track Record'
                            ? 'Hackathons'
                            : m.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
