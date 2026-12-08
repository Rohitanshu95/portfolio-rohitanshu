import React, { useState } from 'react';
import SectionHeader from '../common/SectionHeader';
import { submitContact } from '../../services/api';

export default function Contact({ profile }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatusMessage(null);
    setErrorMessage(null);

    try {
      const response = await submitContact(formData);
      setStatusMessage(response.message || 'Thank you for reaching out! Rohitanshu will get back to you shortly.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setErrorMessage(err.message || 'Failed to transmit message. Please try again or email directly.');
    } finally {
      setLoading(false);
    }
  };

  const email = profile?.email || 'rohitanshudhar07@gmail.com';
  const phone = profile?.phone || '+91 8144598272';
  const location = profile?.location || 'Bhubaneswar, Odisha, India';
  const githubUrl = profile?.githubUrl || 'https://github.com/Rohitanshu95';
  const linkedinUrl = profile?.linkedinUrl || 'https://linkedin.com/in/rohitanshu-dhar';

  const connectLinks = [
    {
      label: 'LinkedIn',
      value: linkedinUrl.replace(/^https?:\/\/(www\.)?linkedin\.com\//, ''),
      href: linkedinUrl,
      external: true,
      iconBg: '#0A66C2',
      iconColor: '#FFFFFF',
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      )
    },
    {
      label: 'GitHub',
      value: githubUrl.replace(/^https?:\/\/(www\.)?/, ''),
      href: githubUrl,
      external: true,
      iconBg: '#F8FAFC',
      iconColor: '#0F172A',
      icon: (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
        </svg>
      )
    },
    {
      label: 'Email',
      value: email,
      href: `mailto:${email}`,
      external: false,
      iconBg: '#EA4335',
      iconColor: '#FFFFFF',
      icon: (
        <span className="material-symbols-outlined" style={{ fontSize: '19px' }}>mail</span>
      )
    },
    {
      label: 'Direct Phone',
      value: phone,
      href: `tel:${phone.replace(/\s+/g, '')}`,
      external: false,
      iconBg: '#2563EB',
      iconColor: '#FFFFFF',
      icon: (
        <span className="material-symbols-outlined" style={{ fontSize: '19px' }}>call</span>
      )
    }
  ];

  return (
    <section className="deck-card-contact page-screen contact-section-responsive" id="contact">
      <div className="container contact-container-responsive">
        <div className="bento-card-glow-blue" aria-hidden="true" />
        <div className="bento-card-glow-red" aria-hidden="true" />

        <SectionHeader
          num="08"
          eyebrow="CONNECT"
          title="Let's connect"
          description={`Clickable links are right below — or send a message directly. Based in ${location}.`}
        />

        <div className="contact-grid bento-connect-grid">
          {/* Left Column: Sleek Horizontal Link Rows (Matching Reference Without Photo) */}
          <div className="bento-connect-links">
            <svg width="0" height="0" style={{ position: 'absolute', pointerEvents: 'none' }} aria-hidden="true">
              <defs>
                <linearGradient id="connectOrbitGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="50%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#f43f5e" />
                </linearGradient>
              </defs>
            </svg>
            {connectLinks.map((item, idx) => (
              <a
                key={idx}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className="bento-connect-row"
              >
                <svg className="bento-connect-orbit-svg" aria-hidden="true">
                  <rect
                    x="1"
                    y="1"
                    rx="14"
                    ry="14"
                    pathLength="100"
                    className="bento-connect-orbit-rect"
                    style={{ animationDelay: `${-idx * 1.1}s` }}
                  />
                  <rect
                    x="1"
                    y="1"
                    rx="14"
                    ry="14"
                    pathLength="100"
                    className="bento-connect-orbit-dot"
                    style={{ animationDelay: `${-idx * 1.1}s` }}
                  />
                </svg>
                <div className="bento-connect-row-left">
                  <div
                    className="bento-connect-icon"
                    style={{ backgroundColor: item.iconBg, color: item.iconColor }}
                  >
                    {item.icon}
                  </div>
                  <div className="bento-connect-text">
                    <span className="bento-connect-label">{item.label}</span>
                    <span className="bento-connect-value">{item.value}</span>
                  </div>
                </div>
                <span className="bento-connect-arrow" aria-hidden="true">
                  →
                </span>
              </a>
            ))}
          </div>

          {/* Right Column: Controlled Glass Contact Form */}
          <div className="bento-nested-card contact-form-card">
            <form onSubmit={handleSubmit} className="contact-form-body">
              {statusMessage && (
                <div className="contact-alert-box contact-alert-success">
                  <span className="material-symbols-outlined" style={{ color: '#6ee7b7' }}>check_circle</span>
                  <span>{statusMessage}</span>
                </div>
              )}

              {errorMessage && (
                <div className="contact-alert-box contact-alert-error">
                  <span className="material-symbols-outlined" style={{ color: '#fca5a5' }}>error</span>
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="contact-form-row">
                <div className="form-group contact-form-field">
                  <label className="form-label" htmlFor="name">Your Name</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Sarah Connor"
                    required
                    className="form-input"
                  />
                </div>

                <div className="form-group contact-form-field">
                  <label className="form-label" htmlFor="email">Your Email</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="s.connor@enterprise.ai"
                    required
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="subject">Subject / Project Scope</label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="AI Engineer Role / RAG Implementation Discussion"
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Details on your team, project requirements, or timelines..."
                  required
                  className="form-textarea"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary contact-submit-btn"
              >
                {loading ? (
                  <>
                    <span className="material-symbols-outlined animate-spin" style={{ fontSize: '18px' }}>sync</span>
                    <span>Transmitting Message...</span>
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>send</span>
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
