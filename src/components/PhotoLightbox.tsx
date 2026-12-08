import React from 'react';
import { MapPin, CheckCircle2, AlertTriangle, X, Camera } from 'lucide-react';
import type { Language, PhotoStage, Resolution } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface PhotoLightboxProps {
  resolution: Resolution | null;
  language: Language;
  onClose: () => void;
}

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({
  resolution,
  language,
  onClose,
}) => {
  if (!resolution) return null;
  const t = TRANSLATIONS[language];

  const stages: Array<{ key: PhotoStage; label: string }> = [
    { key: 'before', label: t.stageBefore },
    { key: 'under_working', label: t.stageUnderWorking },
    { key: 'after', label: t.stageAfter },
  ];

  return (
    <div className="gk-modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="gk-modal" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: 12,
            marginBottom: 16,
          }}
        >
          <div>
            <span className="gk-badge gk-badge-sage" style={{ marginBottom: 6 }}>
              {resolution.id} · {t.geotagPhotosTitle}
            </span>
            <h3 style={{ margin: 0, fontSize: '1.15rem' }}>{resolution.title[language]}</h3>
          </div>
          <button
            type="button"
            className="gk-btn gk-btn-secondary gk-btn-sm"
            onClick={onClose}
            aria-label={t.closeBtn}
          >
            <X size={16} />
            <span>{t.closeBtn}</span>
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {stages.map(({ key, label }) => {
            const photo = resolution.photos[key];
            return (
              <div key={key} className="gk-photo-box">
                <div
                  style={{
                    padding: '10px 12px',
                    backgroundColor: 'var(--sand)',
                    borderBottom: '1px solid var(--border)',
                    fontWeight: 700,
                    fontSize: '0.88rem',
                  }}
                >
                  {label}
                </div>
                {photo ? (
                  <>
                    <img
                      src={photo.dataUrl}
                      alt={label}
                      className="gk-photo-img"
                      style={{ height: 170 }}
                    />
                    <div style={{ padding: 12, fontSize: '0.82rem', backgroundColor: 'var(--card)' }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 6,
                          fontWeight: 600,
                          marginBottom: 4,
                        }}
                      >
                        <MapPin size={14} color="var(--sage-darker)" />
                        <span>{photo.locationName}</span>
                      </div>
                      <div style={{ color: 'var(--ink-muted)', fontFamily: 'monospace' }}>
                        {photo.lat.toFixed(5)}, {photo.lng.toFixed(5)}
                      </div>
                      <div style={{ color: 'var(--ink-muted)', marginTop: 2 }}>
                        {photo.timestamp}
                      </div>
                      <div style={{ marginTop: 8 }}>
                        {photo.geofenceValid ? (
                          <span className="gk-badge gk-badge-success">
                            <CheckCircle2 size={13} />
                            {t.geofenceVerified}
                          </span>
                        ) : (
                          <span className="gk-badge gk-badge-danger">
                            <AlertTriangle size={13} />
                            {t.geofenceOutside}
                          </span>
                        )}
                      </div>
                    </div>
                  </>
                ) : (
                  <div
                    style={{
                      padding: 28,
                      textAlign: 'center',
                      color: 'var(--ink-muted)',
                      fontSize: '0.88rem',
                    }}
                  >
                    <Camera size={24} style={{ opacity: 0.5, marginBottom: 6 }} />
                    <div>{t.photoMissing}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {resolution.aiEvaluation && (
          <div className="gk-alert gk-alert-sage" style={{ marginTop: 16 }}>
            <div>
              <strong>
                {t.aiScore}: {resolution.aiEvaluation.scorePercent}%
              </strong>
              <div style={{ fontSize: '0.9rem', marginTop: 4 }}>
                {resolution.aiEvaluation.summary[language]}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
