import { useState } from 'react';
import {
  INITIAL_NOTIFICATIONS,
  INITIAL_RESOLUTIONS,
  INITIAL_USERS,
  INITIAL_VILLAGES,
  INITIAL_WORKERS,
} from './data/mockData';
import type {
  AppNotification,
  GeotagPhoto,
  GramSabhaNotice,
  Language,
  RegisteredUser,
  Resolution,
  ResolutionStatus,
  Role,
  Village,
} from './types';
import { computeHonestRating, runAiPhotoComparison } from './utils/evaluation';
import {
  fetchUserByPhoneFromSupabase,
  syncApproveSecretary,
  syncRegisterUser,
} from './lib/supabaseService';
import { LoginView } from './components/LoginView';
import { NodalOfficerPortal } from './components/NodalOfficerPortal';
import { OfficialPortal } from './components/OfficialPortal';
import { PhotoLightbox } from './components/PhotoLightbox';
import { PortalLinksBar } from './components/PortalLinksBar';
import { ResolutionCard } from './components/ResolutionCard';
import { TopBar } from './components/TopBar';
import { VillagerPortal } from './components/VillagerPortal';
import { WorkerPortal } from './components/WorkerPortal';

export type StandalonePageName =
  | 'LoginView'
  | 'NodalOfficerPortal'
  | 'OfficialPortal'
  | 'PhotoLightbox'
  | 'PortalLinksBar'
  | 'ResolutionCard'
  | 'TopBar'
  | 'VillagerPortal'
  | 'WorkerPortal';

interface StandalonePageProps {
  page: StandalonePageName;
}

export function StandalonePage({ page }: StandalonePageProps) {
  const [language, setLanguage] = useState<Language>('en');
  const [villages, setVillages] = useState<Village[]>(INITIAL_VILLAGES);
  const [resolutions, setResolutions] = useState<Resolution[]>(INITIAL_RESOLUTIONS);
  const [workers] = useState(INITIAL_WORKERS);
  const [registeredUsers, setRegisteredUsers] = useState<RegisteredUser[]>(INITIAL_USERS);
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);
  const [inspectedResolution, setInspectedResolution] = useState<Resolution | null>(
    page === 'PhotoLightbox' ? INITIAL_RESOLUTIONS[0] : null
  );
  const [lastActionMsg, setLastActionMsg] = useState<string | null>(null);

  const activeVillage = villages[0];
  const primaryWorker = workers[0];

  const handleRegister = (payload: {
    role: Role;
    fullName: string;
    identifier: string;
    pin: string;
    password?: string;
    villageId: string;
    villageName?: string;
    district?: string;
    block?: string;
    state?: string;
    panchayatLevel?: string;
    habitation?: string;
    tradeOrDesignation?: string;
    optedAsWorker?: boolean;
  }): RegisteredUser => {
    const newUser: RegisteredUser = {
      id: `user-${Date.now()}`,
      role: payload.role,
      fullName: payload.fullName,
      identifier: payload.identifier,
      pin: payload.pin,
      password: payload.password,
      villageId: payload.villageId,
      district: payload.district,
      block: payload.block,
      state: payload.state,
      panchayatLevel: payload.panchayatLevel,
      habitation: payload.habitation,
      tradeOrDesignation: payload.tradeOrDesignation,
      optedAsWorker: payload.optedAsWorker,
      approvalStatus: payload.role === 'official' ? 'pending_president' : 'approved',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setRegisteredUsers((prev) => [newUser, ...prev]);
    void syncRegisterUser(newUser);
    return newUser;
  };

  const handleApproveSecretary = (userId: string): RegisteredUser | null => {
    let updated: RegisteredUser | null = null;
    setRegisteredUsers((prev) =>
      prev.map((u) => {
        if (u.id === userId) {
          updated = { ...u, approvalStatus: 'approved' };
          return updated;
        }
        return u;
      })
    );
    void syncApproveSecretary(userId);
    return updated;
  };

  const handleSubmitVote = (
    resolutionId: string,
    voterName: string,
    stars: number,
    comment: string
  ) => {
    setResolutions((prev) =>
      prev.map((r) => {
        if (r.id !== resolutionId) return r;
        const nextRes: Resolution = {
          ...r,
          villagerVotes: [
            ...r.villagerVotes,
            {
              id: `vote-${Date.now()}`,
              voterName: voterName || 'Villager',
              stars,
              comment,
              date: new Date().toISOString().slice(0, 10),
            },
          ],
        };
        const rating = computeHonestRating(nextRes);
        if (nextRes.villagerVotes.length >= 2 && nextRes.aiEvaluation) {
          nextRes.status = rating.passed ? 'verified_done' : 'rework_required';
        }
        return nextRes;
      })
    );
  };

  const handleUpdateAllocation = (
    resId: string,
    allocatedFunds: number,
    assignedWorkerId: string | null
  ) => {
    const worker = workers.find((w) => w.id === assignedWorkerId) ?? null;
    setResolutions((prev) =>
      prev.map((r) => {
        if (r.id !== resId) return r;
        const nextStatus: ResolutionStatus =
          r.status === 'unassigned' && worker ? 'in_progress' : r.status;
        return {
          ...r,
          allocatedFunds,
          assignedWorkerId: worker ? worker.id : null,
          assignedWorkerName: worker ? worker.name : null,
          status: nextStatus,
        };
      })
    );
  };

  const handlePushSabhaNotice = (villageId: string, notice: GramSabhaNotice) => {
    setVillages((prev) =>
      prev.map((v) => (v.id === villageId ? { ...v, nextSabha: notice } : v))
    );
  };

  const handleSetResolutionStatus = (resId: string, status: ResolutionStatus) => {
    setResolutions((prev) => prev.map((r) => (r.id === resId ? { ...r, status } : r)));
  };

  const handleToggleRollover = (resId: string) => {
    setResolutions((prev) =>
      prev.map((r) => (r.id === resId ? { ...r, inRolloverPack: !r.inRolloverPack } : r))
    );
  };

  const handleImportMoMResolutions = (
    villageId: string,
    items: Array<{ title: string; category: string; priorityStars: number }>
  ) => {
    const today = new Date().toISOString().slice(0, 10);
    const created: Resolution[] = items.map((item, idx) => ({
      id: `GS-2026-${resolutions.length + idx + 10}`,
      villageId,
      title: { en: item.title, ta: item.title, hi: item.title },
      description: {
        en: `Extracted from Sabha Saar Minutes of Meeting (${item.category}).`,
        ta: `சபா சார் கூட்ட அறிக்கையிலிருந்து எடுக்கப்பட்டது (${item.category}).`,
        hi: `सभा सार कार्यवृत्त से निकाला गया प्रस्ताव (${item.category})।`,
      },
      category: item.category,
      sabhaDate: today,
      sabhaSource: 'Sabha Saar MoM #425',
      priorityStars: item.priorityStars,
      allocatedFunds: 0,
      spentFunds: 0,
      assignedWorkerId: null,
      assignedWorkerName: null,
      status: 'unassigned',
      photos: {},
      aiEvaluation: null,
      villagerVotes: [],
      rolloverCount: 0,
      inRolloverPack: false,
    }));
    setResolutions((prev) => [...created, ...prev]);
  };

  const handleUploadStagePhoto = (resId: string, photo: GeotagPhoto) => {
    setResolutions((prev) =>
      prev.map((r) =>
        r.id === resId
          ? {
              ...r,
              photos: { ...r.photos, [photo.stage]: photo },
            }
          : r
      )
    );
  };

  const handleSubmitWorkCompleted = (resId: string) => {
    setResolutions((prev) =>
      prev.map((r) => {
        if (r.id !== resId) return r;
        const { before, under_working, after } = r.photos;
        const allGeofenced = Boolean(
          before?.geofenceValid && under_working?.geofenceValid && after?.geofenceValid
        );
        return {
          ...r,
          status: 'awaiting_verification',
          aiEvaluation: runAiPhotoComparison(
            Boolean(before),
            Boolean(under_working),
            Boolean(after),
            allGeofenced
          ),
        };
      })
    );
  };

  if (page === 'TopBar') {
    return (
      <div className="gk-shell">
        <TopBar
          language={language}
          onChangeLanguage={setLanguage}
          role="villager"
          villages={villages}
          selectedVillageId={activeVillage.id}
          notifications={notifications}
          onMarkAllRead={() =>
            setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
          }
        />
        {lastActionMsg && (
          <main className="gk-container">
            <div className="gk-card-sand" style={{ padding: 12, fontSize: '0.9rem' }}>
              {lastActionMsg}
            </div>
          </main>
        )}
      </div>
    );
  }

  if (page === 'PhotoLightbox') {
    return (
      <div className="gk-shell">
        <main className="gk-container" style={{ paddingTop: 24 }}>
          {!inspectedResolution && (
            <div className="gk-card" style={{ textAlign: 'center' }}>
              <p style={{ marginTop: 0 }}>PhotoLightbox is closed.</p>
              <button
                type="button"
                className="gk-btn gk-btn-primary"
                onClick={() => setInspectedResolution(resolutions[0])}
              >
                Reopen PhotoLightbox
              </button>
            </div>
          )}
        </main>
        <PhotoLightbox
          resolution={inspectedResolution}
          language={language}
          onClose={() => setInspectedResolution(null)}
        />
      </div>
    );
  }

  return (
    <div className="gk-shell">
      <main className="gk-container" style={{ paddingTop: 18 }}>
        {page === 'LoginView' && (
          <>
            <LoginView
              language={language}
              villages={villages}
              workers={workers}
              registeredUsers={registeredUsers}
              onLogin={(user) =>
                setLastActionMsg(`Signed in as ${user.fullName} (${user.role})`)
              }
              onRegister={handleRegister}
              onApproveSecretary={handleApproveSecretary}
              onLookupUser={(role, phone) => fetchUserByPhoneFromSupabase(role, phone)}
            />
            {lastActionMsg && (
              <div className="gk-card-sand" style={{ marginTop: 14, padding: 12 }}>
                {lastActionMsg}
              </div>
            )}
          </>
        )}

        {page === 'NodalOfficerPortal' && (
          <NodalOfficerPortal
            language={language}
            villages={villages}
            resolutions={resolutions}
            onInspectPhotos={setInspectedResolution}
          />
        )}

        {page === 'OfficialPortal' && (
          <OfficialPortal
            language={language}
            village={activeVillage}
            resolutions={resolutions}
            workers={workers}
            onUpdateAllocation={handleUpdateAllocation}
            onPushSabhaNotice={handlePushSabhaNotice}
            onSetResolutionStatus={handleSetResolutionStatus}
            onToggleRollover={handleToggleRollover}
            onImportMoMResolutions={handleImportMoMResolutions}
            onInspectPhotos={setInspectedResolution}
          />
        )}

        {page === 'PortalLinksBar' && <PortalLinksBar language={language} />}

        {page === 'ResolutionCard' && (
          <ResolutionCard
            resolution={resolutions[0]}
            language={language}
            onInspectPhotos={setInspectedResolution}
          />
        )}

        {page === 'VillagerPortal' && (
          <VillagerPortal
            language={language}
            userName="Anitha Devi"
            village={activeVillage}
            resolutions={resolutions}
            onSubmitVote={handleSubmitVote}
            onInspectPhotos={setInspectedResolution}
          />
        )}

        {page === 'WorkerPortal' && (
          <WorkerPortal
            language={language}
            workerId={primaryWorker.id}
            workerName={primaryWorker.name}
            village={activeVillage}
            resolutions={resolutions}
            onUploadStagePhoto={handleUploadStagePhoto}
            onSubmitWorkCompleted={handleSubmitWorkCompleted}
          />
        )}
      </main>

      <PhotoLightbox
        resolution={inspectedResolution}
        language={language}
        onClose={() => setInspectedResolution(null)}
      />
    </div>
  );
}
