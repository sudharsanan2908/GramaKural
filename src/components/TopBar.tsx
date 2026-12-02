import React, { useState } from 'react';
import { Bell, Lock, LogOut, Check } from 'lucide-react';
import type { AppNotification, Language, Role, Village } from '../types';
import { TRANSLATIONS } from '../i18n/translations';

interface TopBarProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  role: Role | null;
  userName: string;
  villages: Village[];
  selectedVillageId: string;
  notifications: AppNotification[];
  onMarkAllRead: () => void;
  onLogout: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  language,
  onChangeLanguage,
  role,
  userName,
  villages,
  selectedVillageId,
  notifications,
  onMarkAllRead,
  onLogout,
}) => {
  const t = TRANSLATIONS[language];
  const [showAlerts, setShowAlerts] = useState(false);

  const villageNotifs = notifications.filter(
    (n) => role === 'nodal' || n.villageId === selectedVillageId
  );
  const unreadCount = villageNotifs.filter((n) => !n.read).length;

  return (
    <header className="gk-topbar">
      <div className="gk-topbar-inner">
        {/* Single Top Row: Logo + Grama Kural on Left, Language Switcher on Right */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            width: '100%',
          }}
        >
          <div className="gk-brand" style={{ gap: 8, minWidth: 0 }}>
            <div
              className="gk-logo"
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                overflow: 'hidden',
                backgroundColor: 'transparent',
                padding: 0,
              }}
            >
              <img
                src="/favicon.svg"
                alt="Grama Kural Logo"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            </div>
            <h1
              className="gk-brand-title"
              style={{ fontSize: '1.05rem', whiteSpace: 'nowrap' }}
            >
              {t.appName}
            </h1>
          </div>

          {/* Language Switcher: English / தமிழ் / हिन्दी */}
          <div
            className="gk-lang-group"
            role="group"
            aria-label="Language switcher"
            style={{ flexShrink: 0 }}
          >
            <button
              type="button"
              className={`gk-lang-btn ${language === 'en' ? 'active' : ''}`}
              style={{ padding: '4px 9px', minHeight: 30, fontSize: '0.78rem' }}
              onClick={() => onChangeLanguage('en')}
            >
              EN
            </button>
            <button
              type="button"
              className={`gk-lang-btn ${language === 'ta' ? 'active' : ''}`}
              style={{ padding: '4px 9px', minHeight: 30, fontSize: '0.78rem' }}
              onClick={() => onChangeLanguage('ta')}
            >
              தமிழ்
            </button>
            <button
              type="button"
              className={`gk-lang-btn ${language === 'hi' ? 'active' : ''}`}
              style={{ padding: '4px 9px', minHeight: 30, fontSize: '0.78rem' }}
              onClick={() => onChangeLanguage('hi')}
            >
              हिन्दी
            </button>
          </div>
        </div>

        {/* Secondary Row when signed in */}
        {role && (
          <div className="gk-topbar-actions" style={{ width: '100%', justifyContent: 'space-between' }}>
            {role !== 'nodal' ? (
              <span
                className="gk-daylight-pill"
                title={t.villageLockedHint}
                style={{ backgroundColor: 'var(--sage-soft)', borderColor: 'var(--border-strong)' }}
              >
                <Lock size={13} />
                <span>
                  {villages.find((v) => v.id === selectedVillageId)?.name[language] ?? ''}
                </span>
              </span>
            ) : (
              <span />
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {/* Alerts Popover */}
              <div style={{ position: 'relative' }}>
                <button
                  type="button"
                  className="gk-btn gk-btn-outline gk-btn-sm"
                  onClick={() => setShowAlerts((prev) => !prev)}
                  aria-label={t.notifications}
                >
                  <Bell size={16} />
                  <span>{t.notifications}</span>
                  {unreadCount > 0 && (
                    <span
                      style={{
                        backgroundColor: 'var(--danger)',
                        color: '#fff',
                        borderRadius: '999px',
                        padding: '1px 7px',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                      }}
                    >
                      {unreadCount}
                    </span>
                  )}
                </button>

                {showAlerts && (
                  <div
                    className="gk-card"
                    style={{
                      position: 'absolute',
                      right: 0,
                      top: 'calc(100% + 8px)',
                      width: 'min(360px, 90vw)',
                      zIndex: 60,
                      boxShadow: 'var(--shadow-md)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: 10,
                      }}
                    >
                      <strong>{t.notifications}</strong>
                      {unreadCount > 0 && (
                        <button
                          type="button"
                          className="gk-btn gk-btn-sm gk-btn-secondary"
                          onClick={onMarkAllRead}
                        >
                          <Check size={14} />
                          {t.markAllRead}
                        </button>
                      )}
                    </div>
                    {villageNotifs.length === 0 ? (
                      <p style={{ margin: 0, color: 'var(--ink-muted)', fontSize: '0.9rem' }}>
                        {t.noNotifications}
                      </p>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {villageNotifs.map((n) => (
                          <div
                            key={n.id}
                            style={{
                              padding: 10,
                              borderRadius: 'var(--radius-sm)',
                              backgroundColor: n.read ? 'var(--muted)' : 'var(--sage-soft)',
                              border: '1px solid var(--border)',
                              fontSize: '0.88rem',
                            }}
                          >
                            <div>{n.message[language]}</div>
                            <div
                              style={{
                                marginTop: 4,
                                fontSize: '0.75rem',
                                color: 'var(--ink-muted)',
                              }}
                            >
                              {n.timestamp}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* User & Sign Out */}
              <button
                type="button"
                className="gk-btn gk-btn-secondary gk-btn-sm"
                onClick={onLogout}
                title={`${userName} · ${t.logout}`}
              >
                <LogOut size={15} />
                <span>{t.switchRole}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
