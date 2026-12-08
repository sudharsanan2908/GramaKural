import React, { useState } from 'react';
import {
  AlertCircle,
  Award,
  Bell,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  FileText,
  Globe,
  Info,
  KeyRound,
  Lock,
  LogOut,
  MapPin,
  Shield,
  ShieldCheck,
  ThumbsUp,
  User,
  UserCog,
} from 'lucide-react';
import type { Language, Village } from '../types';

export type PortalDockTab =
  | 'pai_funds'
  | 'vote'
  | 'resolutions_sabha'
  | 'profile_settings';

interface PortalBottomDockProps {
  activeTab: PortalDockTab;
  onSelectTab: (tab: PortalDockTab) => void;
}

const DOCK_ITEMS: Array<{
  id: PortalDockTab;
  label: string;
  ariaLabel: string;
  icon: React.ReactNode;
}> = [
  {
    id: 'pai_funds',
    label: 'PAI & Funds',
    ariaLabel: 'PAI and Funds Received',
    icon: <Award size={19} />,
  },
  {
    id: 'vote',
    label: 'Vote',
    ariaLabel: 'Vote on Works',
    icon: <ThumbsUp size={19} />,
  },
  {
    id: 'resolutions_sabha',
    label: 'Sabha',
    ariaLabel: 'Resolutions and Gram Sabha Whereabouts',
    icon: <ClipboardList size={19} />,
  },
  {
    id: 'profile_settings',
    label: 'Profile',
    ariaLabel: 'Profile and Settings',
    icon: <UserCog size={19} />,
  },
];

export const PortalBottomDock: React.FC<PortalBottomDockProps> = ({
  activeTab,
  onSelectTab,
}) => {
  return (
    <nav className="gk-bottom-dock" aria-label="Portal Navigation">
      {DOCK_ITEMS.map((item) => {
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectTab(item.id)}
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
  );
};

interface ProfileSettingsCardProps {
  userName: string;
  roleLabel: string;
  village?: Village;
  scopeTitle?: string;
  scopeSubtitle?: string;
  hidePaiBadge?: boolean;
  language: Language;
  onChangeLanguage?: (lang: Language) => void;
  onLogout?: () => void;
  onUpdateCredentials?: (newPin?: string, newPassword?: string) => boolean;
  onSwitchDualRole?: () => void;
  dualRoleLabel?: string;
}

export const ProfileSettingsCard: React.FC<ProfileSettingsCardProps> = ({
  userName,
  roleLabel,
  village,
  scopeTitle,
  scopeSubtitle,
  hidePaiBadge = false,
  language,
  onChangeLanguage,
  onLogout,
  onUpdateCredentials,
  onSwitchDualRole,
  dualRoleLabel,
}) => {
  const [sabhaAlerts, setSabhaAlerts] = useState(true);
  const [workUpdates, setWorkUpdates] = useState(true);
  const [openLegal, setOpenLegal] = useState<'terms' | 'privacy' | null>(null);
  const [showChangeCreds, setShowChangeCreds] = useState(false);
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [credStatus, setCredStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const handleSaveCredentials = (e: React.FormEvent) => {
    e.preventDefault();
    setCredStatus(null);
    const trimmedPin = newPin.trim();
    const trimmedPass = newPassword.trim();

    if (!trimmedPin && !trimmedPass) {
      setCredStatus({ type: 'err', text: 'Enter a new PIN or a new Password to update.' });
      return;
    }
    if (trimmedPin && (trimmedPin.length < 4 || trimmedPin.length > 6 || !/^\d+$/.test(trimmedPin))) {
      setCredStatus({ type: 'err', text: 'PIN must be 4 to 6 digits.' });
      return;
    }
    if (trimmedPin && trimmedPin !== confirmPin.trim()) {
      setCredStatus({ type: 'err', text: 'New PIN and Confirm PIN do not match.' });
      return;
    }
    if (trimmedPass && trimmedPass.length < 6) {
      setCredStatus({ type: 'err', text: 'Password must be at least 6 characters.' });
      return;
    }
    if (trimmedPass && trimmedPass !== confirmPassword.trim()) {
      setCredStatus({ type: 'err', text: 'New Password and Confirm Password do not match.' });
      return;
    }

    const updated = onUpdateCredentials?.(trimmedPin || undefined, trimmedPass || undefined);
    if (updated === false) {
      setCredStatus({ type: 'err', text: 'Unable to update credentials for this account.' });
      return;
    }

    setNewPin('');
    setConfirmPin('');
    setNewPassword('');
    setConfirmPassword('');
    setCredStatus({
      type: 'ok',
      text: 'PIN / Password updated and synced successfully.',
    });
  };

  const languages: Array<{ code: Language; label: string }> = [
    { code: 'en', label: 'English' },
    { code: 'ta', label: 'தமிழ்' },
    { code: 'hi', label: 'हिन्दी' },
  ];

  const toggleLegal = (section: 'terms' | 'privacy') => {
    setOpenLegal((prev) => (prev === section ? null : section));
  };

  return (
    <div className="gk-animate-in" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <UserCog size={20} color="var(--sage-darker)" />
        <h2 style={{ margin: 0, fontSize: '1.2rem' }}>Profile and Settings</h2>
      </div>

      {/* 1. Account & Panchayat Details */}
      <div className="gk-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 16,
                backgroundColor: 'var(--sage-soft)',
                color: 'var(--sage-darker)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <User size={24} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '1.08rem', color: 'var(--ink)' }}>
                {userName}
              </div>
              <span className="gk-badge gk-badge-sage" style={{ marginTop: 4 }}>
                {roleLabel}
              </span>
            </div>
          </div>

          {!hidePaiBadge && village && (
            <span className="gk-badge gk-badge-sand">
              PAI {village.paiScore}/100
            </span>
          )}
        </div>

        <div className="gk-card-muted" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
            <MapPin size={16} color="var(--sage-darker)" />
            <span>{scopeTitle ?? village?.name[language] ?? ''}</span>
          </div>
          <div style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', paddingLeft: 24 }}>
            {scopeSubtitle ??
              (village
                ? `${village.block} Block · ${village.district} District · ${village.state}`
                : '')}
          </div>
        </div>

        <div
          className="gk-alert gk-alert-sage"
          style={{ padding: '10px 12px', alignItems: 'center' }}
        >
          <ShieldCheck size={18} color="var(--sage-darker)" />
          <div style={{ fontSize: '0.86rem' }}>
            <strong>2-Step Verification Active</strong> — PIN / Password + Mandatory OTP on sign-in
          </div>
        </div>

        {onUpdateCredentials && (
          <div
            style={{
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border)',
              overflow: 'hidden',
            }}
          >
            <button
              type="button"
              onClick={() => {
                setShowChangeCreds((prev) => !prev);
                setCredStatus(null);
              }}
              aria-expanded={showChangeCreds}
              style={{
                width: '100%',
                padding: '11px 14px',
                background: showChangeCreds ? 'var(--sage-soft)' : 'var(--sand)',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer',
                fontWeight: 700,
                fontSize: '0.9rem',
                color: 'var(--ink)',
                fontFamily: 'inherit',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <KeyRound size={16} color="var(--sage-darker)" />
                Change PIN & Password
              </span>
              {showChangeCreds ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
            </button>

            {showChangeCreds && (
              <form
                onSubmit={handleSaveCredentials}
                className="gk-animate-in"
                style={{
                  padding: 14,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                  backgroundColor: 'var(--card)',
                  borderTop: '1px solid var(--border)',
                }}
              >
                <div className="gk-grid-2">
                  <div className="gk-field" style={{ marginBottom: 0 }}>
                    <label className="gk-label" htmlFor="prof-new-pin">
                      New PIN (4–6 digits)
                    </label>
                    <input
                      id="prof-new-pin"
                      type="password"
                      inputMode="numeric"
                      maxLength={6}
                      className="gk-input"
                      placeholder="Optional"
                      value={newPin}
                      onChange={(e) => setNewPin(e.target.value)}
                    />
                  </div>
                  <div className="gk-field" style={{ marginBottom: 0 }}>
                    <label className="gk-label" htmlFor="prof-confirm-pin">
                      Confirm New PIN
                    </label>
                    <input
                      id="prof-confirm-pin"
                      type="password"
                      inputMode="numeric"
                      maxLength={6}
                      className="gk-input"
                      placeholder="Confirm PIN"
                      value={confirmPin}
                      onChange={(e) => setConfirmPin(e.target.value)}
                    />
                  </div>
                </div>

                <div className="gk-grid-2">
                  <div className="gk-field" style={{ marginBottom: 0 }}>
                    <label className="gk-label" htmlFor="prof-new-pass">
                      New Password
                    </label>
                    <input
                      id="prof-new-pass"
                      type="password"
                      className="gk-input"
                      placeholder="Min 6 chars"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                    />
                  </div>
                  <div className="gk-field" style={{ marginBottom: 0 }}>
                    <label className="gk-label" htmlFor="prof-confirm-pass">
                      Confirm Password
                    </label>
                    <input
                      id="prof-confirm-pass"
                      type="password"
                      className="gk-input"
                      placeholder="Confirm Password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                  </div>
                </div>

                {credStatus && (
                  <div
                    className={`gk-alert ${
                      credStatus.type === 'ok' ? 'gk-alert-sage' : 'gk-alert-danger'
                    }`}
                    style={{ padding: 10, fontSize: '0.84rem', fontWeight: 600 }}
                  >
                    {credStatus.type === 'ok' ? (
                      <CheckCircle2 size={16} color="var(--sage-darker)" />
                    ) : (
                      <AlertCircle size={16} color="var(--danger)" />
                    )}
                    <span>{credStatus.text}</span>
                  </div>
                )}

                <button type="submit" className="gk-btn gk-btn-primary gk-btn-sm" style={{ width: '100%' }}>
                  Save New PIN / Password
                </button>
              </form>
            )}
          </div>
        )}
      </div>

      {/* 2. Preferences: Language & Notification Toggles */}
      <div className="gk-card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {onChangeLanguage && (
          <div>
            <div
              className="gk-label"
              style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}
            >
              <Globe size={15} />
              <span>Language</span>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  className={`gk-btn gk-btn-sm ${
                    language === lang.code ? 'gk-btn-primary' : 'gk-btn-outline'
                  }`}
                  onClick={() => onChangeLanguage(lang.code)}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div>
          <div
            className="gk-label"
            style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}
          >
            <Bell size={15} />
            <span>Notifications</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--sand)',
                border: '1px solid var(--border)',
                cursor: 'pointer',
                fontSize: '0.88rem',
                fontWeight: 600,
              }}
            >
              <span>Gram Sabha 1-Day Prior Alerts</span>
              <input
                type="checkbox"
                checked={sabhaAlerts}
                onChange={(e) => setSabhaAlerts(e.target.checked)}
                style={{ width: 18, height: 18, accentColor: 'var(--sage)' }}
              />
            </label>

            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--sand)',
                border: '1px solid var(--border)',
                cursor: 'pointer',
                fontSize: '0.88rem',
                fontWeight: 600,
              }}
            >
              <span>Completed Work & Voting Updates</span>
              <input
                type="checkbox"
                checked={workUpdates}
                onChange={(e) => setWorkUpdates(e.target.checked)}
                style={{ width: 18, height: 18, accentColor: 'var(--sage)' }}
              />
            </label>
          </div>
        </div>
      </div>

      {/* 3. Terms & Conditions + Privacy Policy */}
      <div className="gk-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div
          className="gk-label"
          style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}
        >
          <Shield size={15} />
          <span>Legal & Compliance</span>
        </div>

        {/* Terms and Conditions */}
        <div
          style={{
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border)',
            overflow: 'hidden',
          }}
        >
          <button
            type="button"
            onClick={() => toggleLegal('terms')}
            aria-expanded={openLegal === 'terms'}
            style={{
              width: '100%',
              padding: '12px 14px',
              background: openLegal === 'terms' ? 'var(--sage-soft)' : 'var(--sand)',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer',
              fontWeight: 700,
              fontSize: '0.92rem',
              color: 'var(--ink)',
              fontFamily: 'inherit',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <FileText size={16} color="var(--sage-darker)" />
              Terms and Conditions
            </span>
            {openLegal === 'terms' ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
          </button>
          {openLegal === 'terms' && (
            <div
              className="gk-animate-in"
              style={{
                padding: '12px 14px',
                fontSize: '0.85rem',
                lineHeight: 1.55,
                color: 'var(--ink-secondary)',
                backgroundColor: 'var(--card)',
                borderTop: '1px solid var(--border)',
              }}
            >
              <p style={{ margin: '0 0 8px' }}>
                <strong>1. Civic Transparency Use:</strong> Grama Kural is a village governance
                and social-audit portal for viewing Gram Panchayat PAI scores, fund allocations,
                resolutions, and Gram Sabha schedules.
              </p>
              <p style={{ margin: '0 0 8px' }}>
                <strong>2. Honest Citizen Voting:</strong> Ratings (1–5 stars) and verification
                feedback must reflect genuine on-ground work quality. Manipulative or duplicate
                submissions may be flagged during Gram Sabha audits.
              </p>
              <p style={{ margin: 0 }}>
                <strong>3. Field Photo Authenticity:</strong> Workers must capture authentic
                Before, Under-Working, and After site photos within the designated Panchayat
                geofence.
              </p>
            </div>
          )}
        </div>

        {/* Privacy Policy */}
        <div
          style={{
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border)',
            overflow: 'hidden',
          }}
        >
          <button
            type="button"
            onClick={() => toggleLegal('privacy')}
            aria-expanded={openLegal === 'privacy'}
            style={{
              width: '100%',
              padding: '12px 14px',
              background: openLegal === 'privacy' ? 'var(--sage-soft)' : 'var(--sand)',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer',
              fontWeight: 700,
              fontSize: '0.92rem',
              color: 'var(--ink)',
              fontFamily: 'inherit',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Lock size={16} color="var(--sage-darker)" />
              Privacy Policy
            </span>
            {openLegal === 'privacy' ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
          </button>
          {openLegal === 'privacy' && (
            <div
              className="gk-animate-in"
              style={{
                padding: '12px 14px',
                fontSize: '0.85rem',
                lineHeight: 1.55,
                color: 'var(--ink-secondary)',
                backgroundColor: 'var(--card)',
                borderTop: '1px solid var(--border)',
              }}
            >
              <p style={{ margin: '0 0 8px' }}>
                <strong>1. Data We Collect:</strong> We store only your name, phone number,
                Panchayat/habitation details, and civic votes or work-stage photos you submit.
              </p>
              <p style={{ margin: '0 0 8px' }}>
                <strong>2. Location & Camera:</strong> GPS coordinates are used solely to verify
                geofenced field-work photos; we do not track background location.
              </p>
              <p style={{ margin: 0 }}>
                <strong>3. Storage & Control:</strong> Records are synced securely to the project
                database and are never sold or shared for advertising. You may request account
                removal through your Panchayat Secretary.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* 4. App Info & Sign Out */}
      <div className="gk-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '0.84rem',
            color: 'var(--ink-muted)',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Info size={15} />
            Grama Kural · Mobile Portal
          </span>
          <span>v1.0.0</span>
        </div>

        {onSwitchDualRole && dualRoleLabel && (
          <button
            type="button"
            className="gk-btn gk-btn-primary gk-btn-sm"
            style={{ width: '100%' }}
            onClick={onSwitchDualRole}
          >
            {dualRoleLabel}
          </button>
        )}

        {onLogout && (
          <button
            type="button"
            className="gk-btn gk-btn-outline"
            style={{ width: '100%', borderColor: 'var(--danger)', color: 'var(--danger)' }}
            onClick={onLogout}
          >
            <LogOut size={17} />
            <span>Sign Out</span>
          </button>
        )}
      </div>
    </div>
  );
};
