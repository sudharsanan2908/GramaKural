import React, { useState } from 'react';
import {
  AlertTriangle,
  Award,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Clock,
  IndianRupee,
  MapPin,
  Star,
  ThumbsUp,
} from 'lucide-react';
import type {
  Language,
  Resolution,
  Village,
} from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { formatINR } from '../utils/evaluation';
import { PaiGauge } from './PaiGauge';
import { ResolutionCard } from './ResolutionCard';
import {
  PortalBottomDock,
  ProfileSettingsCard,
  type PortalDockTab,
} from './PortalBottomDock';

interface VillagerPortalProps {
  language: Language;
  userName: string;
  village: Village;
  resolutions: Resolution[];
  onSubmitVote: (resolutionId: string, voterName: string, stars: number, comment: string) => void;
  onInspectPhotos: (res: Resolution) => void;
  onChangeLanguage?: (lang: Language) => void;
  onLogout?: () => void;
  onUpdateCredentials?: (newPin?: string, newPassword?: string) => boolean;
  onSwitchDualRole?: () => void;
}

export const VillagerPortal: React.FC<VillagerPortalProps> = ({
  language,
  userName,
  village,
  resolutions,
  onSubmitVote,
  onInspectPhotos,
  onChangeLanguage,
  onLogout,
  onUpdateCredentials,
  onSwitchDualRole,
}) => {
  const t = TRANSLATIONS[language];
  const [activeTab, setActiveTab] = useState<PortalDockTab>('pai_funds');

  // Per-resolution voting state
  const [draftStars, setDraftStars] = useState<Record<string, number>>({});
  const [draftComment, setDraftComment] = useState<Record<string, string>>({});
  const [votedIds, setVotedIds] = useState<Record<string, boolean>>({});

  const villageResolutions = resolutions.filter((r) => r.villageId === village.id);
  const votableResolutions = villageResolutions.filter(
    (r) =>
      r.status === 'awaiting_verification' ||
      r.status === 'verified_done' ||
      r.status === 'rework_required'
  );
  const remainingFunds = Math.max(0, village.totalFunds - village.spentFunds);

  const handleVote = (resId: string) => {
    const stars = draftStars[resId] ?? 4;
    const comment = draftComment[resId] ?? '';
    onSubmitVote(resId, userName, stars, comment);
    setVotedIds((prev) => ({ ...prev, [resId]: true }));
  };

  return (
    <div className="gk-portal-with-dock">
      {/* 1. PAI and Funds Received */}
      {activeTab === 'pai_funds' && (
        <div className="gk-animate-in" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Award size={20} color="var(--sage-darker)" />
            <h2 style={{ margin: 0, fontSize: '1.2rem' }}>PAI and Funds Received</h2>
          </div>

          <div className="gk-grid-2">
        <div className="gk-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="gk-badge gk-badge-sage">
              <Award size={14} />
              {t.paiScore}
            </span>
            <span style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
              {village.name[language]}
            </span>
          </div>

          <PaiGauge
            score={village.paiScore}
            outOfLabel={t.paiOutOf100}
            ariaLabel={`${t.paiScore}: ${village.paiScore} ${t.paiOutOf100}`}
            maxWidth={230}
          />
        </div>

        <div className="gk-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="gk-badge gk-badge-sand">
              <IndianRupee size={14} />
              {t.villageFunds}
            </span>
            <span style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
              {village.district}, {village.block}
            </span>
          </div>
          <div style={{ fontSize: '2.1rem', fontWeight: 700, color: 'var(--ink)' }}>
            {formatINR(village.totalFunds)}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
            <span>
              <strong>{t.allocated}:</strong> {formatINR(village.allocatedFunds)}
            </span>
            <span>
              <strong>{t.spent}:</strong> {formatINR(village.spentFunds)}
            </span>
            <span>
              <strong>{t.remaining}:</strong> {formatINR(remainingFunds)}
            </span>
          </div>
        </div>
          </div>

          <div className="gk-card">
            <h3 style={{ margin: '0 0 14px', fontSize: '1.08rem' }}>{t.paiBreakdownTitle}</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {village.paiIndicators.map((ind) => (
                <div key={ind.key}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: 6,
                      gap: 8,
                    }}
                  >
                    <span style={{ fontWeight: 600, fontSize: '0.94rem' }}>
                      {ind.label[language]}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span
                        className={`gk-badge ${
                          ind.isLacking ? 'gk-badge-danger' : 'gk-badge-success'
                        }`}
                      >
                        {ind.isLacking ? t.lackingBadge : t.onTrackBadge}
                      </span>
                      <strong>
                        {ind.score}/{ind.maxScore}
                      </strong>
                    </div>
                  </div>
                  <div className="gk-progress-track">
                    <div
                      className="gk-progress-fill"
                      style={{
                        width: `${ind.score}%`,
                        backgroundColor: ind.isLacking ? 'var(--danger)' : 'var(--sage)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. Resolutions and Gram Sabha Whereabouts */}
      {activeTab === 'resolutions_sabha' && (
        <div className="gk-animate-in" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <ClipboardList size={20} color="var(--sage-darker)" />
            <h2 style={{ margin: 0, fontSize: '1.2rem' }}>
              Resolutions and Gram Sabha Whereabouts
            </h2>
            <span className="gk-badge gk-badge-sage">{villageResolutions.length}</span>
          </div>

          {/* Prominent Gram Sabha Whereabouts + 1-Day-Before Lacking PAI Alert */}
          <div
            className={`gk-alert ${village.nextSabha.isTomorrow ? 'gk-alert-warning' : 'gk-alert-sage'}`}
            style={{ flexDirection: 'column', gap: 12 }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                width: '100%',
                gap: 10,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {village.nextSabha.isTomorrow ? (
                  <AlertTriangle size={22} color="var(--warning)" />
                ) : (
                  <Calendar size={22} color="var(--sage-darker)" />
                )}
                <strong style={{ fontSize: '1.05rem' }}>
                  {village.nextSabha.isTomorrow ? t.tomorrowPaiAlertTitle : t.nextGramSabha}
                </strong>
              </div>
              <span className="gk-badge gk-badge-sand">
                {village.nextSabha.date} · {village.nextSabha.time}
              </span>
            </div>

            <div className="gk-grid-2" style={{ width: '100%' }}>
              <div
                style={{
                  backgroundColor: 'var(--card)',
                  padding: 12,
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border)',
                }}
              >
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--ink-muted)' }}>
                  {t.venue} ({t.nextGramSabha})
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4, fontWeight: 600 }}>
                  <MapPin size={16} color="var(--sage-darker)" />
                  <span>{village.nextSabha.venue[language]}</span>
                </div>
                <div style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', marginTop: 6 }}>
                  {village.nextSabha.manualMessage[language]}
                </div>
              </div>

              <div
                style={{
                  backgroundColor: 'var(--card)',
                  padding: 12,
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border)',
                }}
              >
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--danger)' }}>
                  {t.lackingAreaLabel}
                </div>
                <div style={{ marginTop: 4, fontWeight: 600 }}>
                  {village.nextSabha.lackingPaiArea[language]}
                </div>
              </div>
            </div>
          </div>

          {/* Upcoming Sabha Details Card */}
          <div className="gk-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Calendar size={20} color="var(--sage-darker)" />
                <h3 style={{ margin: 0, fontSize: '1.08rem' }}>{t.upcomingSabhaWhereabouts}</h3>
              </div>
              {village.nextSabha.isTomorrow && (
                <span className="gk-badge gk-badge-warning">1 Day Left</span>
              )}
            </div>

            <div className="gk-card-muted" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Clock size={16} color="var(--sage-darker)" />
                <div>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--ink-muted)' }}>
                    {t.dateAndTime}
                  </div>
                  <div style={{ fontWeight: 700 }}>
                    {village.nextSabha.date} · {village.nextSabha.time}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <MapPin size={16} color="var(--sage-darker)" style={{ marginTop: 2, flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--ink-muted)' }}>
                    {t.venue}
                  </div>
                  <div style={{ fontWeight: 600 }}>{village.nextSabha.venue[language]}</div>
                </div>
              </div>
            </div>

            <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
              Published: {village.nextSabha.publishedAt}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {villageResolutions
              .slice()
              .sort((a, b) => b.priorityStars - a.priorityStars)
              .map((res) => (
                <ResolutionCard
                  key={res.id}
                  resolution={res}
                  language={language}
                  onInspectPhotos={onInspectPhotos}
                />
              ))}
          </div>
        </div>
      )}

      {/* 2. Vote on Works */}
      {activeTab === 'vote' && (
        <section className="gk-animate-in">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <ThumbsUp size={20} color="var(--sage-darker)" />
            <h2 style={{ margin: 0, fontSize: '1.2rem' }}>Vote on Works</h2>
            <span className="gk-badge gk-badge-sage">{votableResolutions.length}</span>
          </div>

          <div className="gk-card-sand" style={{ marginBottom: 16 }}>
            <h3 style={{ margin: '0 0 4px', fontSize: '1.1rem' }}>{t.voteSectionTitle}</h3>
            <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
              {t.voteSectionDesc}
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {votableResolutions.map((res) => {
              const currentStars = draftStars[res.id] ?? 4;
              const hasVoted = votedIds[res.id];

              return (
                <ResolutionCard
                  key={res.id}
                  resolution={res}
                  language={language}
                  onInspectPhotos={onInspectPhotos}
                  actions={
                    hasVoted ? (
                      <span className="gk-badge gk-badge-success">
                        <CheckCircle2 size={14} />
                        {t.alreadyVoted}
                      </span>
                    ) : (
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          gap: 8,
                          backgroundColor: 'var(--sand)',
                          padding: '8px 12px',
                          borderRadius: 'var(--radius-sm)',
                          border: '1px solid var(--border)',
                        }}
                      >
                        <span style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                          {t.yourRating}:
                        </span>
                        <div style={{ display: 'inline-flex', gap: 4 }}>
                          {[1, 2, 3, 4, 5].map((starVal) => (
                            <button
                              key={starVal}
                              type="button"
                              onClick={() =>
                                setDraftStars((prev) => ({ ...prev, [res.id]: starVal }))
                              }
                              aria-label={`${starVal} stars`}
                              style={{
                                border: 'none',
                                background: 'transparent',
                                padding: 4,
                                cursor: 'pointer',
                                display: 'inline-flex',
                              }}
                            >
                              <Star
                                size={22}
                                fill={starVal <= currentStars ? 'var(--warning)' : 'none'}
                                color={
                                  starVal <= currentStars
                                    ? 'var(--warning)'
                                    : 'var(--border-strong)'
                                }
                              />
                            </button>
                          ))}
                        </div>
                        <input
                          type="text"
                          className="gk-input"
                          style={{ width: 190, minHeight: 38, padding: '6px 10px' }}
                          placeholder={t.optionalNote}
                          value={draftComment[res.id] ?? ''}
                          onChange={(e) =>
                            setDraftComment((prev) => ({ ...prev, [res.id]: e.target.value }))
                          }
                        />
                        <button
                          type="button"
                          className="gk-btn gk-btn-primary gk-btn-sm"
                          onClick={() => handleVote(res.id)}
                        >
                          {t.submitVoteBtn}
                        </button>
                      </div>
                    )
                  }
                />
              );
            })}
          </div>
        </section>
      )}

      {/* 4. Profile and Settings */}
      {activeTab === 'profile_settings' && (
        <ProfileSettingsCard
          userName={userName}
          roleLabel={t.roles.villager.title}
          village={village}
          language={language}
          onChangeLanguage={onChangeLanguage}
          onLogout={onLogout}
          onUpdateCredentials={onUpdateCredentials}
          onSwitchDualRole={onSwitchDualRole}
          dualRoleLabel={t.switchToWorkerView}
        />
      )}

      <PortalBottomDock activeTab={activeTab} onSelectTab={setActiveTab} />
    </div>
  );
};
