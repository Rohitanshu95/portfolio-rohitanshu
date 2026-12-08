import React from 'react';

export default function SectionHeader({ eyebrow, title, description, num, showArrow = false }) {
  const renderStyledTitle = (text) => {
    if (!text) return null;
    const words = String(text).trim().split(/\s+/);
    if (words.length <= 1) {
      return <span className="bento-title-accent">{text}</span>;
    }
    const leading = words.slice(0, -1).join(' ');
    const trailing = words[words.length - 1];
    return (
      <>
        <span className="bento-title-main">{leading} </span>
        <span className="bento-title-accent">{trailing}</span>
      </>
    );
  };

  return (
    <div className="bento-section-header">
      {eyebrow && (
        <div className="bento-eyebrow">
          <span className="bento-eyebrow-dash" aria-hidden="true" />
          <span className="bento-eyebrow-text">
            {num ? `${num} · ` : ''}{eyebrow}
          </span>
        </div>
      )}

      <div className="bento-header-title-row">
        <h2 className="bento-section-title">{renderStyledTitle(title)}</h2>
        {showArrow && (
          <div className="editorial-header-arrow" aria-hidden="true">
            <svg
              className="editorial-arrow-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </div>
        )}
      </div>

      {description && <p className="bento-section-desc">{description}</p>}
    </div>
  );
}
