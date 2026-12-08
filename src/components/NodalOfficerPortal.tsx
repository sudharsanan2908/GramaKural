import React, { useState } from 'react';
import {
  Award,
  Calendar,
  CheckCircle2,
  Eye,
  IndianRupee,
  Landmark,
  MapPin,
  MessageSquarePlus,
  RefreshCw,
  Send,
  UserCog,
  X,
} from 'lucide-react';
import type { AppNotification, Language, Resolution, Village } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { formatINR } from '../utils/evaluation';
import { PaiGauge } from './PaiGauge';
import { ProfileSettingsCard } from './PortalBottomDock';
import { ResolutionCard } from './ResolutionCard';

type NodalDockTab = 'overview' | 'villages' | 'requests' | 'profile';

interface NodalOfficerPortalProps {
  language: Language;
  userName?: string;
  villages: Village[];
  resolutions: Resolution[];
  notifications?: AppNotification[];
  onInspectPhotos: (res: Resolution) => void;
  onSendNodalNote?: (
    villageId: string,
    subject: string,
    message: string
  ) => void;
  onChangeLanguage?: (lang: Language) => void;
  onLogout?: () => void;
  onUpdateCredentials?: (newPin?: string, newPassword?: string) => boolean;
}

export const NodalOfficerPortal: React.FC<NodalOfficerPortalProps> = ({
  language,
  userName = 'District Nodal Officer',
  villages,
  resolutions,
  notifications = [],
  onInspectPhotos,
  onSendNodalNote,
  onChangeLanguage,
  onLogout,
  onUpdateCredentials,
}) => {
  const t = TRANSLATIONS[language];
  const [activeTab, setActiveTab] = useState<NodalDockTab>('overview');
  const [inspectVillageId, setInspectVillageId] = useState<string | null>(null);
  const [noteSubject, setNoteSubject] = useState('PAI & Work Review');
  const [noteMessage, setNoteMessage] = useState('');
  const [noteSentSuccess, setNoteSentSuccess] = useState(false);

  // Dedicated "Requests" tab state (send request to know about any village)
  const [reqVillageId, setReqVillageId] = useState<string>(villages[0]?.id ?? '');
  const [reqTopic, setReqTopic] = useState('Village Progress & PAI Status');
  const [reqMessage, setReqMessage] = useState('');
  const [reqSuccess, setReqSuccess] = useState(false);

  const avgPai = Math.round(
    villages.reduce((acc, v) => acc + v.paiScore, 0) / Math.max(1, villages.length)
  );
  const totalFunds = villages.reduce((acc, v) => acc + v.totalFunds, 0);
  const totalRolloverOrRework = resolutions.filter(
    (r) => r.status === 'rework_required' || r.inRolloverPack
  ).length;

  const inspectedVillage = villages.find((v) => v.id === inspectVillageId) ?? null;
  const inspectedResolutions = resolutions.filter((r) => r.villageId === inspectVillageId);
  const inspectedVillageNotes = notifications.filter(
    (n) =>
      n.villageId === inspectVillageId &&
      n.message.en.startsWith('[Nodal Officer')
  );

  const handleSendNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inspectedVillage || !noteMessage.trim()) return;
    onSendNodalNote?.(inspectedVillage.id, noteSubject.trim() || 'Official Query', noteMessage.trim());
    setNoteMessage('');
    setNoteSentSuccess(true);
    setTimeout(() => setNoteSentSuccess(false), 3500);
  };

  const allNodalRequests = notifications.filter((n) =>
    n.message.en.startsWith('[Nodal Officer')
  );

  const handleSendRequestPage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqVillageId || !reqMessage.trim()) return;
    onSendNodalNote?.(reqVillageId, reqTopic, reqMessage.trim());
    setReqMessage('');
    setReqSuccess(true);
    setTimeout(() => setReqSuccess(false), 3500);
  };

  const nodalDockItems: Array<{
    id: NodalDockTab;
    label: string;
    ariaLabel: string;
    icon: React.ReactNode;
  }> = [
    { id: 'overview', label: 'District', ariaLabel: 'District KPIs & Overview', icon: <Landmark size={19} /> },
    { id: 'villages', label: 'Villages', ariaLabel: 'All Villages & Inspect', icon: <Eye size={19} /> },
    { id: 'requests', label: 'Requests', ariaLabel: 'Request Info from Villages', icon: <MessageSquarePlus size={19} /> },
    { id: 'profile', label: 'Profile', ariaLabel: 'Profile and Settings', icon: <UserCog size={19} /> },
  ];

  return (
    <div className="gk-portal-with-dock">
      {/* 1. District Overview & KPIs */}
      {activeTab === 'overview' && (
        <div className="gk-animate-in">
          <div className="gk-card-sand" style={{ marginBottom: 18 }}>
            <h2 style={{ margin: '0 0 4px', fontSize: '1.25rem' }}>{t.nodalHeading}</h2>
            <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: '0.94rem' }}>
              {t.nodalSubheading}
            </p>
          </div>

      {/* Top 4 Aggregated KPIs */}
      <div className="gk-grid-4" style={{ marginBottom: 20 }}>
        <div className="gk-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--ink-muted)', fontSize: '0.84rem', fontWeight: 600 }}>
            <Landmark size={16} color="var(--sage-darker)" />
            <span>{t.totalVillages}</span>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 700, marginTop: 6 }}>{villages.length}</div>
        </div>

        <div className="gk-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--ink-muted)', fontSize: '0.84rem', fontWeight: 600 }}>
            <Award size={16} color="var(--sage-darker)" />
            <span>{t.avgPaiScore}</span>
          </div>
          <PaiGauge
            score={avgPai}
            outOfLabel="/ 100"
            ariaLabel={`${t.avgPaiScore}: ${avgPai} / 100`}
            maxWidth={165}
          />
        </div>

        <div className="gk-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--ink-muted)', fontSize: '0.84rem', fontWeight: 600 }}>
            <IndianRupee size={16} color="var(--sage-darker)" />
            <span>{t.totalFundsDisbursed}</span>
          </div>
          <div style={{ fontSize: '1.65rem', fontWeight: 700, marginTop: 8 }}>
            {formatINR(totalFunds)}
          </div>
        </div>

        <div className="gk-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--ink-muted)', fontSize: '0.84rem', fontWeight: 600 }}>
            <RefreshCw size={16} color="var(--danger)" />
            <span>{t.reworkAndRollovers}</span>
          </div>
          <div style={{ fontSize: '2rem', fontWeight: 700, marginTop: 6, color: 'var(--danger)' }}>
            {totalRolloverOrRework}
          </div>
        </div>
      </div>
        </div>
      )}

      {/* 2. Multi-Village Table */}
      {activeTab === 'villages' && (
      <div className="gk-card gk-animate-in" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="gk-table-wrap">
          <table className="gk-table">
            <thead>
              <tr>
                <th>{t.villageColumn}</th>
                <th>{t.paiScore}</th>
                <th>{t.fundsUtilizedColumn}</th>
                <th>{t.rolloverPackColumn}</th>
                <th>{t.lackingAreaLabel}</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {villages.map((v) => {
                const vRes = resolutions.filter((r) => r.villageId === v.id);
                const rolloverCount = vRes.filter((r) => r.inRolloverPack).length;
                const utilPct = Math.round((v.spentFunds / Math.max(1, v.totalFunds)) * 100);
                const lacking = v.paiIndicators.filter((i) => i.isLacking);

                return (
                  <tr key={v.id}>
                    <td>
                      <div style={{ fontWeight: 700 }}>{v.name[language]}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                        {v.block}, {v.district}
                      </div>
                    </td>
                    <td>
                      <strong style={{ color: v.paiScore < 65 ? 'var(--danger)' : 'var(--sage-darker)' }}>
                        {v.paiScore}/100
                      </strong>
                    </td>
                    <td>
                      <div style={{ fontWeight: 600 }}>
                        {formatINR(v.spentFunds)} / {formatINR(v.totalFunds)}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{utilPct}% spent</div>
                    </td>
                    <td>
                      <span
                        className={`gk-badge ${
                          rolloverCount > 0 ? 'gk-badge-warning' : 'gk-badge-success'
                        }`}
                      >
                        {rolloverCount} / 5
                      </span>
                    </td>
                    <td style={{ maxWidth: 240, fontSize: '0.85rem' }}>
                      {lacking.length > 0
                        ? lacking.map((l) => `${l.label[language]} (${l.score})`).join(', ')
                        : t.onTrackBadge}
                    </td>
                    <td>
                      <button
                        type="button"
                        className="gk-btn gk-btn-outline gk-btn-sm"
                        onClick={() => setInspectVillageId(v.id)}
                      >
                        <Eye size={15} />
                        <span>{t.inspectVillageBtn}</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      )}

      {/* 3. Request Info from Any Village */}
      {activeTab === 'requests' && (
        <div className="gk-animate-in" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <MessageSquarePlus size={20} color="var(--sage-darker)" />
            <h2 style={{ margin: 0, fontSize: '1.2rem' }}>
              Request Information from Villages
            </h2>
          </div>

          <form
            onSubmit={handleSendRequestPage}
            className="gk-card"
            style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
          >
            <div className="gk-field" style={{ marginBottom: 0 }}>
              <label className="gk-label" htmlFor="req-village">
                Select Gram Panchayat / Village
              </label>
              <select
                id="req-village"
                className="gk-select"
                value={reqVillageId}
                onChange={(e) => setReqVillageId(e.target.value)}
              >
                {villages.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name[language]} ({v.block} · {v.district})
                  </option>
                ))}
              </select>
            </div>

            <div className="gk-field" style={{ marginBottom: 0 }}>
              <label className="gk-label" htmlFor="req-topic">
                Request Topic
              </label>
              <select
                id="req-topic"
                className="gk-select"
                value={reqTopic}
                onChange={(e) => setReqTopic(e.target.value)}
              >
                <option value="Village Progress & PAI Status">Village Progress & PAI Status</option>
                <option value="Fund Utilization Report">Fund Utilization Report</option>
                <option value="Pending / Rework Works">Pending / Rework Works</option>
                <option value="Gram Sabha Compliance">Gram Sabha Compliance</option>
                <option value="General Inquiry">General Inquiry</option>
              </select>
            </div>

            <div className="gk-field" style={{ marginBottom: 0 }}>
              <label className="gk-label" htmlFor="req-message">
                Question / Information Request
              </label>
              <textarea
                id="req-message"
                rows={4}
                className="gk-textarea"
                placeholder="Ask the Panchayat officials about works, fund status, PAI gaps, or Gram Sabha updates..."
                value={reqMessage}
                onChange={(e) => setReqMessage(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="gk-btn gk-btn-primary"
              disabled={!reqMessage.trim()}
              style={{ alignSelf: 'flex-start' }}
            >
              <Send size={16} />
              <span>Send Request to Village Officials</span>
            </button>

            {reqSuccess && (
              <div className="gk-alert gk-alert-sage" style={{ padding: 10 }}>
                <CheckCircle2 size={17} color="var(--sage-darker)" />
                <strong>Request sent and synced to village officials.</strong>
              </div>
            )}
          </form>

          {allNodalRequests.length > 0 && (
            <div className="gk-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <h3 style={{ margin: 0, fontSize: '1.05rem' }}>
                Sent Requests ({allNodalRequests.length})
              </h3>
              {allNodalRequests.map((n) => {
                const targetVillage = villages.find((v) => v.id === n.villageId);
                return (
                  <div
                    key={n.id}
                    className="gk-card-muted"
                    style={{ padding: '10px 12px', fontSize: '0.88rem' }}
                  >
                    <div style={{ fontWeight: 700, color: 'var(--sage-darker)', marginBottom: 2 }}>
                      {targetVillage?.name[language] ?? n.villageId}
                    </div>
                    <div>{n.message[language]}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--ink-muted)', marginTop: 4 }}>
                      {n.timestamp}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 4. Profile and Settings (District-wide scope, no single village or PAI badge) */}
      {activeTab === 'profile' && (
        <ProfileSettingsCard
          userName={userName}
          roleLabel={t.roles.nodal.title}
          scopeTitle="All Villages & Gram Panchayats"
          scopeSubtitle={`Monitoring ${villages.length} Panchayats · District-wide Oversight`}
          hidePaiBadge
          language={language}
          onChangeLanguage={onChangeLanguage}
          onLogout={onLogout}
          onUpdateCredentials={onUpdateCredentials}
        />
      )}

      {/* Village Drilldown Modal (Immediate popup for any of the 130+ villages) */}
      {inspectedVillage && (
        <div
          className="gk-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setInspectVillageId(null)}
        >
          <div
            className="gk-modal gk-animate-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="gk-card-sand"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 12,
                marginBottom: 16,
              }}
            >
              <div>
                <h3 style={{ margin: 0 }}>{inspectedVillage.name[language]}</h3>
                <span style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                  {inspectedVillage.block} Block · {inspectedVillage.district} · {inspectedVillage.state}
                </span>
              </div>
              <button
                type="button"
                className="gk-btn gk-btn-secondary gk-btn-sm"
                onClick={() => setInspectVillageId(null)}
              >
                <X size={15} />
                <span>{t.closeBtn}</span>
              </button>
            </div>

            {/* Village PAI Gauge & Funds Summary */}
            <div className="gk-grid-2" style={{ marginBottom: 16 }}>
              <div className="gk-card" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <span className="gk-badge gk-badge-sage" style={{ alignSelf: 'flex-start' }}>
                  <Award size={14} />
                  {t.paiScore}
                </span>
                <PaiGauge
                  score={inspectedVillage.paiScore}
                  outOfLabel={t.paiOutOf100}
                  ariaLabel={`${inspectedVillage.name[language]} ${t.paiScore}: ${inspectedVillage.paiScore}`}
                  maxWidth={185}
                />
              </div>

              <div className="gk-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <span className="gk-badge gk-badge-sand" style={{ alignSelf: 'flex-start' }}>
                  <IndianRupee size={14} />
                  {t.villageFunds}
                </span>
                <div style={{ fontSize: '1.65rem', fontWeight: 700 }}>
                  {formatINR(inspectedVillage.totalFunds)}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                  <span>
                    <strong>{t.allocated}:</strong> {formatINR(inspectedVillage.allocatedFunds)}
                  </span>
                  <span>
                    <strong>{t.spent}:</strong> {formatINR(inspectedVillage.spentFunds)}
                  </span>
                  <span>
                    <strong>{t.remaining}:</strong>{' '}
                    {formatINR(Math.max(0, inspectedVillage.totalFunds - inspectedVillage.spentFunds))}
                  </span>
                </div>
              </div>
            </div>

            {/* Theme-wise PAI Breakdown */}
            <div className="gk-card" style={{ marginBottom: 16 }}>
              <h4 style={{ margin: '0 0 12px', fontSize: '1rem' }}>{t.paiBreakdownTitle}</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {inspectedVillage.paiIndicators.map((ind) => (
                  <div key={ind.key}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: 4,
                        gap: 8,
                        fontSize: '0.86rem',
                      }}
                    >
                      <span style={{ fontWeight: 600 }}>{ind.label[language]}</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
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

            {/* Upcoming Gram Sabha Whereabouts */}
            <div className="gk-card-muted" style={{ marginBottom: 16, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: '0.92rem' }}>
                <Calendar size={16} color="var(--sage-darker)" />
                <span>
                  {t.nextGramSabha}: {inspectedVillage.nextSabha.date} · {inspectedVillage.nextSabha.time}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                <MapPin size={14} color="var(--sage-darker)" />
                <span>{inspectedVillage.nextSabha.venue[language]}</span>
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--danger)' }}>
                {inspectedVillage.nextSabha.lackingPaiArea[language]}
              </div>
            </div>

            {/* Nodal Officer Note / Query to Village Officials */}
            <form
              onSubmit={handleSendNote}
              className="gk-card"
              style={{ marginBottom: 16, display: 'flex', flexDirection: 'column', gap: 10 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <MessageSquarePlus size={18} color="var(--sage-darker)" />
                <h4 style={{ margin: 0, fontSize: '1rem' }}>
                  Note / Query to Village Officials
                </h4>
              </div>

              <div className="gk-field" style={{ marginBottom: 0 }}>
                <label className="gk-label" htmlFor="nodal-note-subject">
                  Topic
                </label>
                <select
                  id="nodal-note-subject"
                  className="gk-select"
                  value={noteSubject}
                  onChange={(e) => setNoteSubject(e.target.value)}
                >
                  <option value="PAI & Work Review">PAI & Work Review</option>
                  <option value="Fund Utilization Query">Fund Utilization Query</option>
                  <option value="Rework / Delay Follow-up">Rework / Delay Follow-up</option>
                  <option value="Gram Sabha Directive">Gram Sabha Directive</option>
                </select>
              </div>

              <div className="gk-field" style={{ marginBottom: 0 }}>
                <label className="gk-label" htmlFor="nodal-note-msg">
                  Message to {inspectedVillage.name[language]} Officials
                </label>
                <textarea
                  id="nodal-note-msg"
                  rows={3}
                  className="gk-textarea"
                  placeholder="Write a note, directive, or question for the Panchayat Secretary..."
                  value={noteMessage}
                  onChange={(e) => setNoteMessage(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="gk-btn gk-btn-primary gk-btn-sm"
                disabled={!noteMessage.trim()}
                style={{ alignSelf: 'flex-start' }}
              >
                <Send size={15} />
                <span>Send to Village Officials</span>
              </button>

              {noteSentSuccess && (
                <div className="gk-alert gk-alert-sage" style={{ padding: 10 }}>
                  <CheckCircle2 size={16} color="var(--sage-darker)" />
                  <strong style={{ fontSize: '0.86rem' }}>
                    Note sent to {inspectedVillage.name[language]} officials.
                  </strong>
                </div>
              )}

              {inspectedVillageNotes.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 4 }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--ink-muted)' }}>
                    Sent Notes ({inspectedVillageNotes.length})
                  </div>
                  {inspectedVillageNotes.map((n) => (
                    <div
                      key={n.id}
                      className="gk-card-muted"
                      style={{ padding: '8px 10px', fontSize: '0.84rem' }}
                    >
                      <div>{n.message[language]}</div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--ink-muted)', marginTop: 2 }}>
                        {n.timestamp}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </form>

            {/* Village Resolutions */}
            <h4 style={{ margin: '0 0 10px', fontSize: '1rem' }}>
              {t.tabResolutions} ({inspectedResolutions.length})
            </h4>
            {inspectedResolutions.length === 0 ? (
              <div className="gk-card" style={{ textAlign: 'center', color: 'var(--ink-muted)', padding: 20 }}>
                No Gram Sabha resolutions logged yet for this Panchayat.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {inspectedResolutions.map((res) => (
                  <ResolutionCard
                    key={res.id}
                    resolution={res}
                    language={language}
                    onInspectPhotos={onInspectPhotos}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <nav className="gk-bottom-dock" aria-label="Nodal Officer Portal Navigation">
        {nodalDockItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              aria-label={item.ariaLabel}
              aria-current={isActive ? 'page' : undefined}
              className={`gk-bottom-nav-item ${isActive ? 'active' : ''}`}
            >
              <span className="gk-bottom-nav-icon" aria-hidden="true">
                {item.icon}
              </span>
              <span className="gk-bottom-nav-label">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
