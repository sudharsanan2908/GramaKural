import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  FileText,
  IndianRupee,
  Megaphone,
  RefreshCw,
  Send,
  ShieldAlert,
  Wallet,
} from 'lucide-react';
import type {
  GramSabhaNotice,
  Language,
  Resolution,
  ResolutionStatus,
  Village,
  WorkerProfile,
} from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { SAMPLE_SABHA_SAAR_MOM } from '../data/mockData';
import { computeHonestRating, formatINR, parseSabhaSaarMoM } from '../utils/evaluation';
import { ResolutionCard } from './ResolutionCard';

interface OfficialPortalProps {
  language: Language;
  village: Village;
  resolutions: Resolution[];
  workers: WorkerProfile[];
  onUpdateAllocation: (resId: string, allocatedFunds: number, workerId: string | null) => void;
  onPushSabhaNotice: (villageId: string, notice: GramSabhaNotice) => void;
  onSetResolutionStatus: (resId: string, status: ResolutionStatus) => void;
  onToggleRollover: (resId: string) => void;
  onImportMoMResolutions: (
    villageId: string,
    items: Array<{ title: string; category: string; priorityStars: number }>
  ) => void;
  onInspectPhotos: (res: Resolution) => void;
}

export const OfficialPortal: React.FC<OfficialPortalProps> = ({
  language,
  village,
  resolutions,
  workers,
  onUpdateAllocation,
  onPushSabhaNotice,
  onSetResolutionStatus,
  onToggleRollover,
  onImportMoMResolutions,
  onInspectPhotos,
}) => {
  const t = TRANSLATIONS[language];
  const [activeTab, setActiveTab] = useState<'funds' | 'push' | 'audit' | 'mom'>('funds');

  const villageResolutions = resolutions.filter((r) => r.villageId === village.id);
  const villageWorkers = workers.filter((w) => w.villageId === village.id);
  const rolloverCount = villageResolutions.filter((r) => r.inRolloverPack).length;

  // Fund & Worker form state per resolution
  const [fundInputs, setFundInputs] = useState<Record<string, number>>({});
  const [workerInputs, setWorkerInputs] = useState<Record<string, string>>({});
  const [savedRowId, setSavedRowId] = useState<string | null>(null);

  // Sabha Push form
  const [sabhaDate, setSabhaDate] = useState(village.nextSabha.date);
  const [sabhaTime, setSabhaTime] = useState(village.nextSabha.time);
  const [sabhaVenue, setSabhaVenue] = useState(village.nextSabha.venue.en);
  const [lackingFocus, setLackingFocus] = useState(village.nextSabha.lackingPaiArea.en);
  const [manualMessage, setManualMessage] = useState(village.nextSabha.manualMessage.en);
  const [isTomorrow, setIsTomorrow] = useState(village.nextSabha.isTomorrow);
  const [pushSuccess, setPushSuccess] = useState(false);

  // Sabha Saar MoM importer
  const [momText, setMomText] = useState('');
  const [momSuccess, setMomSuccess] = useState(false);

  const handleSaveAllocation = (res: Resolution) => {
    const amt = fundInputs[res.id] ?? res.allocatedFunds;
    const wId =
      workerInputs[res.id] !== undefined ? workerInputs[res.id] : res.assignedWorkerId ?? '';
    onUpdateAllocation(res.id, amt, wId || null);
    setSavedRowId(res.id);
    setTimeout(() => setSavedRowId(null), 2500);
  };

  const handlePushSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPushSabhaNotice(village.id, {
      date: sabhaDate,
      time: sabhaTime,
      venue: { en: sabhaVenue, ta: sabhaVenue, hi: sabhaVenue },
      lackingPaiArea: { en: lackingFocus, ta: lackingFocus, hi: lackingFocus },
      manualMessage: { en: manualMessage, ta: manualMessage, hi: manualMessage },
      isTomorrow,
      publishedAt: 'Just now',
    });
    setPushSuccess(true);
    setTimeout(() => setPushSuccess(false), 3500);
  };

  const handleExtractMoM = () => {
    const parsed = parseSabhaSaarMoM(momText);
    if (parsed.length === 0) return;
    onImportMoMResolutions(village.id, parsed);
    setMomText('');
    setMomSuccess(true);
    setTimeout(() => setMomSuccess(false), 3500);
  };

  return (
    <div>
      {/* Up-front PAI + Village Funds Strip */}
      <div className="gk-grid-2" style={{ marginBottom: 18 }}>
        <div className="gk-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="gk-badge gk-badge-sage">
              <Award size={14} />
              {t.paiScore}
            </span>
            <strong>{village.name[language]}</strong>
          </div>
          <div style={{ fontSize: '2.1rem', fontWeight: 700, marginTop: 8, color: 'var(--sage-darker)' }}>
            {village.paiScore} / 100
          </div>
          <div className="gk-progress-track" style={{ marginTop: 8 }}>
            <div className="gk-progress-fill" style={{ width: `${village.paiScore}%` }} />
          </div>
        </div>

        <div className="gk-card">
          <span className="gk-badge gk-badge-sand">
            <IndianRupee size={14} />
            {t.villageFunds}
          </span>
          <div style={{ fontSize: '2.1rem', fontWeight: 700, marginTop: 8 }}>
            {formatINR(village.totalFunds)}
          </div>
          <div style={{ display: 'flex', gap: 14, fontSize: '0.86rem', color: 'var(--ink-secondary)', marginTop: 4 }}>
            <span>
              <strong>{t.allocated}:</strong> {formatINR(village.allocatedFunds)}
            </span>
            <span>
              <strong>{t.spent}:</strong> {formatINR(village.spentFunds)}
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="gk-tabs" role="tablist">
        <button
          type="button"
          className={`gk-tab ${activeTab === 'funds' ? 'active' : ''}`}
          onClick={() => setActiveTab('funds')}
        >
          <Wallet size={17} />
          <span>{t.tabFundsAndAssign}</span>
        </button>
        <button
          type="button"
          className={`gk-tab ${activeTab === 'push' ? 'active' : ''}`}
          onClick={() => setActiveTab('push')}
        >
          <Megaphone size={17} />
          <span>{t.tabSabhaPush}</span>
        </button>
        <button
          type="button"
          className={`gk-tab ${activeTab === 'audit' ? 'active' : ''}`}
          onClick={() => setActiveTab('audit')}
        >
          <ShieldAlert size={17} />
          <span>
            {t.tabWorkAudit} ({rolloverCount}/5)
          </span>
        </button>
        <button
          type="button"
          className={`gk-tab ${activeTab === 'mom' ? 'active' : ''}`}
          onClick={() => setActiveTab('mom')}
        >
          <FileText size={17} />
          <span>{t.tabSabhaSaarImport}</span>
        </button>
      </div>

      {/* TAB 1: Fund Allocation & Worker Assignment */}
      {activeTab === 'funds' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="gk-card-sand">
            <h3 style={{ margin: 0, fontSize: '1.08rem' }}>{t.allocateFundTitle}</h3>
          </div>
          {villageResolutions.map((res) => {
            const currentFund = fundInputs[res.id] ?? res.allocatedFunds;
            const currentWorker =
              workerInputs[res.id] !== undefined
                ? workerInputs[res.id]
                : res.assignedWorkerId ?? '';

            return (
              <div key={res.id} className="gk-card">
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    gap: 8,
                    marginBottom: 12,
                  }}
                >
                  <div>
                    <span className="gk-badge gk-badge-sand" style={{ marginRight: 8 }}>
                      {res.id}
                    </span>
                    <strong>{res.title[language]}</strong>
                  </div>
                  <span className="gk-badge gk-badge-sage">
                    {res.priorityStars} {t.stars} · {t.statusLabels[res.status]}
                  </span>
                </div>

                <div className="gk-grid-3" style={{ alignItems: 'end' }}>
                  <div className="gk-field" style={{ marginBottom: 0 }}>
                    <label className="gk-label">{t.allocateAmountLabel}</label>
                    <input
                      type="number"
                      min={0}
                      step={5000}
                      className="gk-input"
                      value={currentFund}
                      onChange={(e) =>
                        setFundInputs((prev) => ({
                          ...prev,
                          [res.id]: Number(e.target.value),
                        }))
                      }
                    />
                  </div>

                  <div className="gk-field" style={{ marginBottom: 0 }}>
                    <label className="gk-label">{t.assignWorkerLabel}</label>
                    <select
                      className="gk-select"
                      value={currentWorker}
                      onChange={(e) =>
                        setWorkerInputs((prev) => ({ ...prev, [res.id]: e.target.value }))
                      }
                    >
                      <option value="">— {t.unassignedLabel} —</option>
                      {(villageWorkers.length > 0 ? villageWorkers : workers).map((w) => (
                        <option key={w.id} value={w.id}>
                          {w.name} ({w.trade})
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="button"
                    className="gk-btn gk-btn-primary"
                    onClick={() => handleSaveAllocation(res)}
                  >
                    {savedRowId === res.id ? (
                      <>
                        <CheckCircle2 size={16} />
                        <span>Saved</span>
                      </>
                    ) : (
                      <span>{t.saveAllocationBtn}</span>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 2: Manual Push for Gram Sabha Whereabouts & PAI Alert */}
      {activeTab === 'push' && (
        <form className="gk-card" onSubmit={handlePushSubmit}>
          <h3 style={{ margin: '0 0 16px', fontSize: '1.1rem' }}>{t.pushSabhaTitle}</h3>

          <div className="gk-grid-2">
            <div className="gk-field">
              <label className="gk-label">{t.sabhaDateLabel}</label>
              <input
                type="date"
                className="gk-input"
                value={sabhaDate}
                onChange={(e) => setSabhaDate(e.target.value)}
              />
            </div>

            <div className="gk-field">
              <label className="gk-label">{t.sabhaTimeLabel}</label>
              <input
                type="text"
                className="gk-input"
                value={sabhaTime}
                onChange={(e) => setSabhaTime(e.target.value)}
              />
            </div>
          </div>

          <div className="gk-field">
            <label className="gk-label">{t.sabhaVenueLabel}</label>
            <input
              type="text"
              className="gk-input"
              value={sabhaVenue}
              onChange={(e) => setSabhaVenue(e.target.value)}
            />
          </div>

          <div className="gk-field">
            <label className="gk-label">{t.lackingPaiFocusLabel}</label>
            <input
              type="text"
              className="gk-input"
              value={lackingFocus}
              onChange={(e) => setLackingFocus(e.target.value)}
            />
          </div>

          <div className="gk-field">
            <label className="gk-label">{t.manualNoticeLabel}</label>
            <textarea
              rows={3}
              className="gk-textarea"
              value={manualMessage}
              onChange={(e) => setManualMessage(e.target.value)}
            />
          </div>

          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              marginBottom: 16,
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            <input
              type="checkbox"
              checked={isTomorrow}
              onChange={(e) => setIsTomorrow(e.target.checked)}
              style={{ width: 20, height: 20, accentColor: 'var(--sage)' }}
            />
            <span>{t.markTomorrowLabel}</span>
          </label>

          <button type="submit" className="gk-btn gk-btn-primary">
            <Send size={16} />
            <span>{t.pushNoticeBtn}</span>
          </button>

          {pushSuccess && (
            <div className="gk-alert gk-alert-sage" style={{ marginTop: 14 }}>
              <CheckCircle2 size={18} color="var(--sage-darker)" />
              <strong>{t.noticePushedMsg}</strong>
            </div>
          )}
        </form>
      )}

      {/* TAB 3: Worker Work Tracker, Honest Rating Audit & Rollover Pack (Max 5) */}
      {activeTab === 'audit' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="gk-card-sand" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
            <div>
              <h3 style={{ margin: '0 0 4px', fontSize: '1.08rem' }}>
                {t.rolloverPackTitle}: {rolloverCount} / 5
              </h3>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                {t.rolloverLimitNote}
              </p>
            </div>
            <div style={{ minWidth: 160 }}>
              <div className="gk-progress-track">
                <div
                  className="gk-progress-fill"
                  style={{
                    width: `${(rolloverCount / 5) * 100}%`,
                    backgroundColor: rolloverCount >= 5 ? 'var(--warning)' : 'var(--sage)',
                  }}
                />
              </div>
            </div>
          </div>

          {villageResolutions.map((res) => {
            const rating = computeHonestRating(res);
            const canAddRollover = !res.inRolloverPack && rolloverCount < 5;

            return (
              <ResolutionCard
                key={res.id}
                resolution={res}
                language={language}
                onInspectPhotos={onInspectPhotos}
                actions={
                  <>
                    {rating.passed && res.status !== 'verified_done' && (
                      <button
                        type="button"
                        className="gk-btn gk-btn-primary gk-btn-sm"
                        onClick={() => onSetResolutionStatus(res.id, 'verified_done')}
                      >
                        <CheckCircle2 size={15} />
                        <span>{t.markDoneBtn}</span>
                      </button>
                    )}

                    {res.status !== 'rework_required' && res.status !== 'verified_done' && (
                      <button
                        type="button"
                        className="gk-btn gk-btn-danger gk-btn-sm"
                        onClick={() => onSetResolutionStatus(res.id, 'rework_required')}
                      >
                        <RefreshCw size={15} />
                        <span>{t.sendReworkBtn}</span>
                      </button>
                    )}

                    {res.status !== 'verified_done' && (
                      <button
                        type="button"
                        className={`gk-btn gk-btn-sm ${
                          res.inRolloverPack ? 'gk-btn-secondary' : 'gk-btn-outline'
                        }`}
                        disabled={!res.inRolloverPack && !canAddRollover}
                        onClick={() => onToggleRollover(res.id)}
                      >
                        <span>
                          {res.inRolloverPack ? t.removeFromRolloverBtn : t.addToRolloverBtn}
                        </span>
                      </button>
                    )}
                  </>
                }
              />
            );
          })}
        </div>
      )}

      {/* TAB 4: Sabha Saar MoM Importer */}
      {activeTab === 'mom' && (
        <div className="gk-card">
          <h3 style={{ margin: '0 0 6px', fontSize: '1.1rem' }}>{t.sabhaSaarTitle}</h3>
          <p style={{ margin: '0 0 14px', fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
            {t.sabhaSaarDesc}
          </p>

          <div style={{ marginBottom: 12 }}>
            <button
              type="button"
              className="gk-btn gk-btn-secondary gk-btn-sm"
              onClick={() => setMomText(SAMPLE_SABHA_SAAR_MOM)}
            >
              {t.loadSampleMomBtn}
            </button>
          </div>

          <div className="gk-field">
            <textarea
              rows={6}
              className="gk-textarea"
              placeholder="Paste Sabha Saar Minutes of Meeting lines here..."
              value={momText}
              onChange={(e) => setMomText(e.target.value)}
            />
          </div>

          <button
            type="button"
            className="gk-btn gk-btn-primary"
            disabled={!momText.trim()}
            onClick={handleExtractMoM}
          >
            <FileText size={16} />
            <span>{t.extractResolutionsBtn}</span>
          </button>

          {momSuccess && (
            <div className="gk-alert gk-alert-sage" style={{ marginTop: 14 }}>
              <CheckCircle2 size={18} color="var(--sage-darker)" />
              <strong>{t.extractedSuccessMsg}</strong>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
