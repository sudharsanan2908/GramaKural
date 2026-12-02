import React from 'react';
import { ExternalLink, Globe } from 'lucide-react';
import { OFFICIAL_PORTALS } from '../data/mockData';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language } from '../types';

interface PortalLinksBarProps {
  language: Language;
}

export const PortalLinksBar: React.FC<PortalLinksBarProps> = ({ language }) => {
  const t = TRANSLATIONS[language];

  return (
    <section
      className="gk-card-sand"
      style={{ marginTop: 28 }}
      aria-label={t.officialPortalsHeading}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
        <Globe size={20} color="var(--sage-darker)" />
        <h2 style={{ margin: 0, fontSize: '1.08rem' }}>{t.officialPortalsHeading}</h2>
      </div>
      <p style={{ margin: '0 0 16px', fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
        {t.officialPortalsDesc}
      </p>

      <div className="gk-grid-3">
        {OFFICIAL_PORTALS.map((portal) => (
          <a
            key={portal.name}
            href={portal.url}
            target="_blank"
            rel="noopener noreferrer"
            className="gk-card"
            style={{
              padding: '14px 16px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 6,
              textDecoration: 'none',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
              }}
            >
              <strong style={{ color: 'var(--ink)', fontSize: '0.96rem' }}>
                {portal.name}
              </strong>
              <ExternalLink size={16} color="var(--sage-darker)" />
            </div>
            <span style={{ fontSize: '0.83rem', color: 'var(--ink-secondary)' }}>
              {portal.desc[language]}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
};
