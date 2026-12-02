import React from 'react';
import {
  Camera,
  CheckCircle2,
  Clock,
  IndianRupee,
  RefreshCw,
  Star,
  UserCheck,
  UserX,
} from 'lucide-react';
import type { Language, Resolution } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { computeHonestRating, formatINR } from '../utils/evaluation';

interface ResolutionCardProps {
  resolution: Resolution;
  language: Language;
  onInspectPhotos: (res: Resolution) => void;
  actions?: React.ReactNode;
}

export const ResolutionCard: React.FC<ResolutionCardProps> = ({
  resolution,
  language,
  onInspectPhotos,
  actions,
}) => {
  const t = TRANSLATIONS[language];
  const rating = computeHonestRating(resolution);

  const statusBadgeClass: Record<Resolution['status'], string> = {
    unassigned: 'gk-badge-muted',
    in_progress: 'gk-badge-warning',
    awaiting_verification: 'gk-badge-sage',
    verified_done: 'gk-badge-success',
    rework_required: 'gk-badge-danger',
    rolled_over: 'gk-badge-warning',
  };

  const photoCount = [
    resolution.photos.before,
    resolution.photos.under_working,
    resolution.photos.after,
  ].filter(Boolean).length;

  return (
    <article className="gk-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Header Row */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: 10,
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          <span className="gk-badge gk-badge-sand">{resolution.id}</span>
          <span className={`gk-badge ${statusBadgeClass[resolution.status]}`}>
            {resolution.status === 'verified_done' ? (
              <CheckCircle2 size={13} />
            ) : resolution.status === 'rework_required' || resolution.status === 'rolled_over' ? (
              <RefreshCw size={13} />
            ) : (
              <Clock size={13} />
            )}
            {t.statusLabels[resolution.status]}
          </span>
          {resolution.inRolloverPack && (
            <span className="gk-badge gk-badge-warning">Rollover Pack</span>
          )}
        </div>

        {/* Priority Stars */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 4,
            backgroundColor: 'var(--sand)',
            padding: '4px 10px',
            borderRadius: '999px',
            border: '1px solid var(--border)',
          }}
          title={`${t.priority}: ${resolution.priorityStars}/5 ${t.stars}`}
        >
          <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--ink-secondary)' }}>
            {t.priority}:
          </span>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={14}
              fill={i < resolution.priorityStars ? 'var(--warning)' : 'none'}
              color={i < resolution.priorityStars ? 'var(--warning)' : 'var(--border-strong)'}
            />
          ))}
        </div>
      </div>

      {/* Title & Description */}
      <div>
        <h3 style={{ margin: '0 0 6px', fontSize: '1.08rem', lineHeight: 1.35 }}>
          {resolution.title[language]}
        </h3>
        <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
          {resolution.description[language]}
        </p>
      </div>

      {/* Key Metrics Strip: Funds, Worker, Source */}
      <div
        className="gk-card-muted"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
          gap: 12,
          padding: 12,
        }}
      >
        <div>
          <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', fontWeight: 600 }}>
            {t.allocated} / {t.spent}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontWeight: 700 }}>
            <IndianRupee size={14} color="var(--sage-darker)" />
            <span>
              {formatINR(resolution.allocatedFunds)} · {formatINR(resolution.spentFunds)}
            </span>
          </div>
        </div>

        <div>
          <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', fontWeight: 600 }}>
            {t.assignedWorker}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600 }}>
            {resolution.assignedWorkerName ? (
              <>
                <UserCheck size={15} color="var(--sage-darker)" />
                <span>{resolution.assignedWorkerName}</span>
              </>
            ) : (
              <>
                <UserX size={15} color="var(--danger)" />
                <span style={{ color: 'var(--danger)', fontSize: '0.86rem' }}>
                  {t.unassignedLabel}
                </span>
              </>
            )}
          </div>
        </div>

        <div>
          <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', fontWeight: 600 }}>
            {t.sabhaSource}
          </div>
          <div style={{ fontSize: '0.88rem', fontWeight: 600 }}>
            {resolution.sabhaSource} ({resolution.sabhaDate})
          </div>
        </div>
      </div>

      {/* Honest Rating Strip (if AI or Villager scores exist) */}
      {(rating.peoplePercent !== null || rating.aiPercent !== null) && (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
            padding: '10px 14px',
            borderRadius: 'var(--radius-sm)',
            backgroundColor: rating.passed ? 'var(--success-soft)' : 'var(--danger-soft)',
            border: `1px solid ${rating.passed ? '#BFCFAA' : '#E5BEB4'}`,
            fontSize: '0.88rem',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
            <span>
              <strong>{t.peopleScore}:</strong>{' '}
              {rating.peoplePercent !== null ? `${rating.peoplePercent}%` : '—'} (
              {resolution.villagerVotes.length})
            </span>
            <span>
              <strong>{t.aiScore}:</strong>{' '}
              {rating.aiPercent !== null ? `${rating.aiPercent}%` : '—'}
            </span>
            <span>
              <strong>{t.honestRating}:</strong> {rating.honestPercent ?? '—'}%
            </span>
          </div>
          <strong>{rating.passed ? t.verdictPass : t.verdictFail}</strong>
        </div>
      )}

      {/* Footer Actions */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <button
          type="button"
          className="gk-btn gk-btn-outline gk-btn-sm"
          onClick={() => onInspectPhotos(resolution)}
        >
          <Camera size={15} />
          <span>
            {t.viewPhotosBtn} ({photoCount}/3)
          </span>
        </button>

        {actions && <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>{actions}</div>}
      </div>
    </article>
  );
};
