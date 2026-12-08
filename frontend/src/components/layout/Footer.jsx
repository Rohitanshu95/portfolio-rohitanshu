import React from 'react';

export default function Footer({ profile }) {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();
  const fullName = profile?.name || 'Rohitanshu Dhar';
  const nameParts = fullName.split(' ');
  const firstName = (nameParts[0] || 'Rohitanshu').toUpperCase();
  const lastName = (nameParts.slice(1).join(' ') || 'Dhar').toUpperCase();

  return (
    <footer className="editorial-footer bento-footer">
      <div className="container bento-footer-inner">
        <div className="bento-footer-top">
          {/* Brand Col */}
          <div className="bento-footer-brand-col">
            <div className="bento-footer-title-row">
              <span className="bento-footer-brand">
                <span className="bento-footer-first">{firstName} </span>
                <span className="bento-footer-last">{lastName}</span>
              </span>
              <span className="bento-footer-badge">
                <span className="bento-footer-badge-dot" aria-hidden="true" />
                <span>PROD-READY AI</span>
              </span>
            </div>

            <p className="bento-footer-desc">
              Crafted for production-grade GenAI systems, deterministic retrieval pipelines, and autonomous multi-agent loops.
            </p>

            <div className="bento-footer-location">
              <span className="material-symbols-outlined" style={{ fontSize: '15px', color: '#3b82f6' }}>location_on</span>
              <span>{profile?.location || 'Bhubaneswar, Odisha, India'}</span>
            </div>
          </div>

          {/* Social Links (Single Compact Row on Mobile & Desktop) */}
          <div className="bento-footer-socials">
            <a
              href={profile?.githubUrl || 'https://github.com/Rohitanshu95'}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary bento-footer-social-btn"
            >
              <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>terminal</span>
              <span>GitHub</span>
            </a>
            <a
              href={profile?.linkedinUrl || 'https://linkedin.com/in/rohitanshu-dhar'}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary bento-footer-social-btn"
            >
              <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>hub</span>
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${profile?.email || 'rohitanshudhar07@gmail.com'}`}
              className="btn btn-secondary bento-footer-social-btn"
            >
              <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>mail</span>
              <span>Email</span>
            </a>
          </div>
        </div>

        <div className="bento-footer-divider" />

        {/* Bottom Strip */}
        <div className="bento-footer-bottom">
          <p className="bento-footer-copy">
            © {currentYear} {fullName}. Built with deterministic engineering.
          </p>
          <a href="#hero" onClick={scrollToTop} className="editorial-back-to-top bento-back-to-top">
            <span>Back to Top</span>
            <span className="material-symbols-outlined" style={{ fontSize: '15px' }}>arrow_upward</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
