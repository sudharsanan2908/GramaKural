import React, { useState } from 'react';
import {
  Award,
  Calendar,
  Camera,
  CheckCircle2,
  ClipboardList,
  IndianRupee,
  MapPin,
  Send,
  Star,
  ThumbsUp,
  Upload,
} from 'lucide-react';
import type { GeotagPhoto, Language, PhotoStage, Resolution, Village } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import {
  createSitePhotoSvg,
  formatINR,
  isWithinVillageGeofence,
} from '../utils/evaluation';
import { PaiGauge } from './PaiGauge';
import {
  PortalBottomDock,
  ProfileSettingsCard,
  type PortalDockTab,
} from './PortalBottomDock';

interface WorkerPortalProps {
  language: Language;
  workerId: string;
  workerName: string;
  village: Village;
  resolutions: Resolution[];
  onUploadStagePhoto: (resId: string, photo: GeotagPhoto) => void;
  onSubmitWorkCompleted: (resId: string) => void;
  onChangeLanguage?: (lang: Language) => void;
  onLogout?: () => void;
  onUpdateCredentials?: (newPin?: string, newPassword?: string) => boolean;
  onSwitchDualRole?: () => void;
}

export const WorkerPortal: React.FC<WorkerPortalProps> = ({
  language,
  workerId,
  workerName,
  village,
  resolutions,
  onUploadStagePhoto,
  onSubmitWorkCompleted,
  onChangeLanguage,
  onLogout,
  onUpdateCredentials,
  onSwitchDualRole,
}) => {
  const t = TRANSLATIONS[language];
  const [activeTab, setActiveTab] = useState<PortalDockTab>('pai_funds');
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  const myTasks = resolutions.filter((r) => r.assignedWorkerId === workerId);
  const villageResolutions = resolutions.filter((r) => r.villageId === village.id);
  const remainingFunds = Math.max(0, village.totalFunds - village.spentFunds);

  const stages: Array<{ key: PhotoStage; label: string }> = [
    { key: 'before', label: t.stageBefore },
    { key: 'under_working', label: t.stageUnderWorking },
    { key: 'after', label: t.stageAfter },
  ];

  const getTimestampNow = () => {
    const d = new Date();
    return `${d.toISOString().slice(0, 10)} ${d.toTimeString().slice(0, 5)}`;
  };

  const captureGpsAndSave = (
    res: Resolution,
    stage: PhotoStage,
    customDataUrl?: string
  ) => {
    const finalize = (lat: number, lng: number) => {
      const ts = getTimestampNow();
      const geofenceValid = isWithinVillageGeofence(
        lat,
        lng,
        village.centerLat,
        village.centerLng
      );
      const dataUrl =
        customDataUrl || createSitePhotoSvg(stage, res.title.en, lat, lng, ts);
      onUploadStagePhoto(res.id, {
        stage,
        dataUrl,
        lat,
        lng,
        timestamp: ts,
        locationName: `${village.name.en} Site`,
        geofenceValid,
      });
    };

    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => finalize(pos.coords.latitude, pos.coords.longitude),
        () => {
          // Fallback to village site coordinates if GPS permission denied on desktop
          finalize(
            village.centerLat + (Math.random() - 0.5) * 0.004,
            village.centerLng + (Math.random() - 0.5) * 0.004
          );
        },
        { timeout: 3500 }
      );
    } else {
      finalize(village.centerLat + 0.0012, village.centerLng - 0.0011);
    }
  };

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    res: Resolution,
    stage: PhotoStage
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        captureGpsAndSave(res, stage, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCompleteSubmit = (resId: string) => {
    onSubmitWorkCompleted(resId);
    setSubmittedNotice(resId);
    setTimeout(() => setSubmittedNotice(null), 4000);
  };

  return (
    <div className="gk-portal-with-dock">
      {/* 1. PAI and Funds Received */}
      {activeTab === 'pai_funds' && (
        <div className="gk-animate-in" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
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
              <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--ink)' }}>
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

          <div className="gk-card-sand">
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8 }}>
              <div>
                <h3 style={{ margin: '0 0 4px', fontSize: '1.08rem' }}>{t.workerHeading}</h3>
                <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: '0.9rem' }}>
                  {t.workerSubheading} ({myTasks.length} assigned works)
                </p>
              </div>
              <span className="gk-badge gk-badge-sage" style={{ alignSelf: 'center' }}>
                {workerName}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 2. Vote on Works (Worker Field Submissions & Geotagged Works) */}
      {activeTab === 'vote' && (
        <div className="gk-animate-in">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <ThumbsUp size={20} color="var(--sage-darker)" />
            <h2 style={{ margin: 0, fontSize: '1.2rem' }}>Vote on Works</h2>
            <span className="gk-badge gk-badge-sage">{myTasks.length}</span>
          </div>

          <div className="gk-card-sand" style={{ marginBottom: 18 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8 }}>
              <div>
                <h3 style={{ margin: '0 0 4px', fontSize: '1.12rem' }}>{t.workerHeading}</h3>
                <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: '0.92rem' }}>
                  {t.workerSubheading}
                </p>
              </div>
              <span className="gk-badge gk-badge-sage" style={{ alignSelf: 'center' }}>
                {workerName}
              </span>
            </div>
          </div>

          {myTasks.length === 0 ? (
            <div className="gk-card" style={{ textAlign: 'center', padding: 32, color: 'var(--ink-muted)' }}>
              {t.noAssignedTasks}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {myTasks.map((res) => {
            const hasAll3 =
              Boolean(res.photos.before) &&
              Boolean(res.photos.under_working) &&
              Boolean(res.photos.after);

            return (
              <div key={res.id} className="gk-card">
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 8,
                    marginBottom: 10,
                  }}
                >
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span className="gk-badge gk-badge-sand">{res.id}</span>
                    <span className="gk-badge gk-badge-sage">
                      {t.statusLabels[res.status]}
                    </span>
                  </div>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={15}
                        fill={i < res.priorityStars ? 'var(--warning)' : 'none'}
                        color={i < res.priorityStars ? 'var(--warning)' : 'var(--border-strong)'}
                      />
                    ))}
                  </div>
                </div>

                <h3 style={{ margin: '0 0 6px', fontSize: '1.1rem' }}>{res.title[language]}</h3>
                <p style={{ margin: '0 0 14px', fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
                  {res.description[language]} · <strong>{formatINR(res.allocatedFunds)}</strong>
                </p>

                {/* 3 Geotagged Photo Upload Cards */}
                <div className="gk-grid-3" style={{ marginBottom: 16 }}>
                  {stages.map(({ key, label }) => {
                    const photo = res.photos[key];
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
                            <img src={photo.dataUrl} alt={label} className="gk-photo-img" />
                            <div style={{ padding: 10, fontSize: '0.8rem', backgroundColor: 'var(--card)' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontWeight: 600 }}>
                                <MapPin size={13} color="var(--sage-darker)" />
                                <span>
                                  {photo.lat.toFixed(4)}, {photo.lng.toFixed(4)}
                                </span>
                              </div>
                              <div style={{ color: 'var(--ink-muted)', marginTop: 2 }}>
                                {photo.timestamp}
                              </div>
                            </div>
                          </>
                        ) : (
                          <div
                            style={{
                              padding: 20,
                              textAlign: 'center',
                              color: 'var(--ink-muted)',
                              fontSize: '0.85rem',
                            }}
                          >
                            {t.photoMissing}
                          </div>
                        )}

                        <div
                          style={{
                            padding: 10,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 8,
                            backgroundColor: 'var(--card)',
                            borderTop: '1px solid var(--border)',
                          }}
                        >
                          <button
                            type="button"
                            className="gk-btn gk-btn-secondary gk-btn-sm"
                            onClick={() => captureGpsAndSave(res, key)}
                          >
                            <Camera size={15} />
                            <span>{t.captureGeotagSample}</span>
                          </button>

                          <label
                            className="gk-btn gk-btn-outline gk-btn-sm"
                            style={{ cursor: 'pointer', margin: 0 }}
                          >
                            <Upload size={15} />
                            <span>{t.uploadFromDevice}</span>
                            <input
                              type="file"
                              accept="image/*"
                              capture="environment"
                              style={{ display: 'none' }}
                              onChange={(e) => handleFileChange(e, res, key)}
                            />
                          </label>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Submit Work Completed */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 12,
                  }}
                >
                  <span style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                    {!hasAll3 ? t.all3PhotosRequired : '3/3 GPS Photos Ready'}
                  </span>

                  <button
                    type="button"
                    className="gk-btn gk-btn-primary"
                    disabled={!hasAll3}
                    onClick={() => handleCompleteSubmit(res.id)}
                  >
                    <Send size={16} />
                    <span>{t.submitWorkForReviewBtn}</span>
                  </button>
                </div>

                {submittedNotice === res.id && (
                  <div className="gk-alert gk-alert-sage" style={{ marginTop: 12 }}>
                    <CheckCircle2 size={18} color="var(--sage-darker)" />
                    <strong>{t.submittedForReviewMsg}</strong>
                  </div>
                )}
              </div>
            );
          })}
            </div>
          )}
        </div>
      )}

      {/* 3. Resolutions and Gram Sabha Whereabouts */}
      {activeTab === 'resolutions_sabha' && (
        <div className="gk-animate-in" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <ClipboardList size={20} color="var(--sage-darker)" />
            <h2 style={{ margin: 0, fontSize: '1.2rem' }}>
              Resolutions and Gram Sabha Whereabouts
            </h2>
            <span className="gk-badge gk-badge-sage">{villageResolutions.length}</span>
          </div>

          <div className="gk-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Calendar size={18} color="var(--sage-darker)" />
              <strong>{t.upcomingSabhaWhereabouts}</strong>
            </div>
            <div style={{ fontSize: '0.92rem', fontWeight: 600 }}>
              {village.nextSabha.date} · {village.nextSabha.time} — {village.nextSabha.venue[language]}
            </div>
            <div style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
              {village.nextSabha.manualMessage[language]}
            </div>
          </div>

          {villageResolutions.map((res) => (
            <div key={res.id} className="gk-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 6 }}>
                <span className="gk-badge gk-badge-sand">{res.id}</span>
                <span className="gk-badge gk-badge-sage">{t.statusLabels[res.status]}</span>
              </div>
              <h3 style={{ margin: '0 0 4px', fontSize: '1.05rem' }}>{res.title[language]}</h3>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>
                {res.description[language]} · <strong>{formatINR(res.allocatedFunds)}</strong>
              </p>
            </div>
          ))}
        </div>
      )}

      {/* 4. Profile and Settings */}
      {activeTab === 'profile_settings' && (
        <ProfileSettingsCard
          userName={workerName}
          roleLabel={t.roles.worker.title}
          village={village}
          language={language}
          onChangeLanguage={onChangeLanguage}
          onLogout={onLogout}
          onUpdateCredentials={onUpdateCredentials}
          onSwitchDualRole={onSwitchDualRole}
          dualRoleLabel={t.switchToVillagerView}
        />
      )}

      <PortalBottomDock activeTab={activeTab} onSelectTab={setActiveTab} />
    </div>
  );
};
