import React, { useState } from 'react';
import {
  Award,
  Eye,
  IndianRupee,
  Landmark,
  RefreshCw,
  X,
} from 'lucide-react';
import type { Language, Resolution, Village } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { formatINR } from '../utils/evaluation';
import { ResolutionCard } from './ResolutionCard';

interface NodalOfficerPortalProps {
  language: Language;
  villages: Village[];
  resolutions: Resolution[];
  onInspectPhotos: (res: Resolution) => void;
}

export const NodalOfficerPortal: React.FC<NodalOfficerPortalProps> = ({
  language,
  villages,
  resolutions,
  onInspectPhotos,
}) => {
  const t = TRANSLATIONS[language];
  const [inspectVillageId, setInspectVillageId] = useState<string | null>(null);

  const avgPai = Math.round(
    villages.reduce((acc, v) => acc + v.paiScore, 0) / Math.max(1, villages.length)
  );
  const totalFunds = villages.reduce((acc, v) => acc + v.totalFunds, 0);
  const totalRolloverOrRework = resolutions.filter(
    (r) => r.status === 'rework_required' || r.inRolloverPack
  ).length;

  const inspectedVillage = villages.find((v) => v.id === inspectVillageId) ?? null;
  const inspectedResolutions = resolutions.filter((r) => r.villageId === inspectVillageId);

  return (
    <div>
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
          <div style={{ fontSize: '2rem', fontWeight: 700, marginTop: 6, color: 'var(--sage-darker)' }}>
            {avgPai}/100
          </div>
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

      {/* Multi-Village Table */}
      <div className="gk-card" style={{ padding: 0, overflow: 'hidden' }}>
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

      {/* Village Drilldown Section */}
      {inspectedVillage && (
        <section style={{ marginTop: 22 }}>
          <div
            className="gk-card-sand"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 14,
            }}
          >
            <div>
              <h3 style={{ margin: 0 }}>{inspectedVillage.name[language]}</h3>
              <span style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                {inspectedVillage.district} · {t.paiScore}: {inspectedVillage.paiScore}/100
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
        </section>
      )}
    </div>
  );
};
