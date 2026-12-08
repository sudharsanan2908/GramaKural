import { useEffect, useState } from 'react';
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
  WorkerProfile,
} from './types';
import { computeHonestRating, runAiPhotoComparison } from './utils/evaluation';
import {
  fetchOrSeedSupabaseState,
  fetchUserByPhoneFromSupabase,
  syncApproveSecretary,
  syncMarkAllNotificationsRead,
  syncNotification,
  syncRegisterUser,
  syncResolution,
  syncResolutionsBulk,
  syncUpdateUserCredentials,
  syncVillage,
} from './lib/supabaseService';
import { TopBar } from './components/TopBar';
import { LoginView } from './components/LoginView';
import { VillagerPortal } from './components/VillagerPortal';
import { OfficialPortal } from './components/OfficialPortal';
import { NodalOfficerPortal } from './components/NodalOfficerPortal';
import { WorkerPortal } from './components/WorkerPortal';
import { PhotoLightbox } from './components/PhotoLightbox';

const STORAGE_KEY = 'gramakural_state_v6';

interface PersistedState {
  language: Language;
  villages: Village[];
  resolutions: Resolution[];
  workers: WorkerProfile[];
  registeredUsers: RegisteredUser[];
  notifications: AppNotification[];
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as PersistedState;
      if (parsed.villages && parsed.resolutions && parsed.registeredUsers) {
        return parsed;
      }
    }
  } catch {
    // ignore storage errors
  }
  return {
    language: 'en',
    villages: INITIAL_VILLAGES,
    resolutions: INITIAL_RESOLUTIONS,
    workers: INITIAL_WORKERS,
    registeredUsers: INITIAL_USERS,
    notifications: INITIAL_NOTIFICATIONS,
  };
}

export function App() {
  const initial = loadState();
  const [language, setLanguage] = useState<Language>(initial.language);
  const [villages, setVillages] = useState<Village[]>(initial.villages);
  const [resolutions, setResolutions] = useState<Resolution[]>(initial.resolutions);
  const [workers, setWorkers] = useState<WorkerProfile[]>(initial.workers);
  const [registeredUsers, setRegisteredUsers] = useState<RegisteredUser[]>(
    initial.registeredUsers
  );
  const [notifications, setNotifications] = useState<AppNotification[]>(initial.notifications);

  // Always start on the Login & Registration page first
  const [role, setRole] = useState<Role | null>(null);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [userName, setUserName] = useState<string>('');
  const [workerId, setWorkerId] = useState<string | null>(null);
  const [selectedVillageId, setSelectedVillageId] = useState<string>(initial.villages[0].id);
  const [inspectedResolution, setInspectedResolution] = useState<Resolution | null>(null);

  useEffect(() => {
    let active = true;
    void fetchOrSeedSupabaseState({
      villages: INITIAL_VILLAGES,
      workers: INITIAL_WORKERS,
      registeredUsers: INITIAL_USERS,
      resolutions: INITIAL_RESOLUTIONS,
      notifications: INITIAL_NOTIFICATIONS,
    }).then((remote) => {
      if (!active || !remote) return;
      setVillages(remote.villages);
      setWorkers(remote.workers);
      setRegisteredUsers(remote.registeredUsers);
      setResolutions(remote.resolutions);
      setNotifications(remote.notifications);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      const state: PersistedState = {
        language,
        villages,
        resolutions,
        workers,
        registeredUsers,
        notifications,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [language, villages, resolutions, workers, registeredUsers, notifications]);

  const activeVillage = villages.find((v) => v.id === selectedVillageId) ?? villages[0];

  const handleLogin = (user: RegisteredUser) => {
    setRole(user.role);
    setCurrentUserId(user.id);
    setUserName(user.fullName);
    if (user.villageId) {
      setSelectedVillageId(user.villageId);
    }
    setWorkerId(user.workerId ?? null);
  };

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
    // Ensure a Village entry exists if user registered from the eGramSwaraj directory
    if (
      payload.villageId &&
      payload.villageName &&
      !villages.some((v) => v.id === payload.villageId)
    ) {
      const gpTitle = `${payload.villageName} Gram Panchayat`;
      const newVillage: Village = {
        id: payload.villageId,
        name: { en: gpTitle, ta: gpTitle, hi: gpTitle },
        district: payload.district || 'District',
        block: payload.block || 'Block',
        state: payload.state || 'India',
        paiScore: 65,
        totalFunds: 1800000,
        allocatedFunds: 900000,
        spentFunds: 450000,
        centerLat: 11.1271,
        centerLng: 78.6569,
        paiIndicators: [
          {
            key: 'water',
            label: {
              en: 'Water Sufficient Village',
              ta: 'போதுமான குடிநீர் கிராமம்',
              hi: 'जल पर्याप्त गांव',
            },
            score: 54,
            maxScore: 100,
            isLacking: true,
          },
          {
            key: 'infra',
            label: {
              en: 'Self-Sufficient Infrastructure',
              ta: 'சுயசார்பு உள்கட்டமைப்பு',
              hi: 'आत्मनिर्भर बुनियादी ढांचा',
            },
            score: 72,
            maxScore: 100,
            isLacking: false,
          },
        ],
        nextSabha: {
          date: '2026-12-10',
          time: '10:30 AM',
          venue: {
            en: `${payload.villageName} Panchayat Bhavan`,
            ta: `${payload.villageName} பஞ்சாயத்து அலுவலகம்`,
            hi: `${payload.villageName} पंचायत भवन`,
          },
          isTomorrow: false,
          lackingPaiArea: {
            en: 'Water Sufficient Village (54/100)',
            ta: 'போதுமான குடிநீர் (54/100)',
            hi: 'जल पर्याप्त गांव (54/100)',
          },
          manualMessage: {
            en: 'Upcoming Gram Sabha scheduled via eGramSwaraj directory.',
            ta: 'அடுத்த கிராம சபை கூட்டம் திட்டமிடப்பட்டுள்ளது.',
            hi: 'आगामी ग्राम सभा निर्धारित की गई है।',
          },
          publishedAt: 'Just now',
        },
      };
      setVillages((prev) => [...prev, newVillage]);
      void syncVillage(newVillage);
    }

    let newWorkerId: string | undefined;
    let newWorkerProfile: WorkerProfile | undefined;

    if (payload.role === 'worker' || payload.optedAsWorker) {
      newWorkerId = `w-${Date.now()}`;
      newWorkerProfile = {
        id: newWorkerId,
        name: payload.fullName,
        trade: payload.tradeOrDesignation
          ? `${payload.tradeOrDesignation} (Villager Worker)`
          : 'Villager Worker',
        villageId: payload.villageId,
        phone: payload.identifier,
      };
      setWorkers((prev) => [...prev, newWorkerProfile!]);
    }

    const approvalStatus =
      payload.role === 'official' ? 'pending_president' : 'approved';

    const newUser: RegisteredUser = {
      id: `u-${Date.now()}`,
      role: payload.role,
      fullName: payload.fullName,
      identifier: payload.identifier,
      pin: payload.pin,
      password: payload.password || 'grama@123',
      villageId: payload.villageId,
      district: payload.district,
      block: payload.block,
      state: payload.state,
      panchayatLevel: payload.panchayatLevel,
      habitation: payload.habitation,
      tradeOrDesignation: payload.tradeOrDesignation,
      optedAsWorker: payload.optedAsWorker,
      approvalStatus,
      workerId: newWorkerId,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setRegisteredUsers((prev) => [...prev, newUser]);
    void syncRegisterUser(newUser, newWorkerProfile);
    return newUser;
  };

  const handleApproveSecretary = (userId: string): RegisteredUser | null => {
    let approvedUser: RegisteredUser | null = null;
    setRegisteredUsers((prev) =>
      prev.map((u) => {
        if (u.id !== userId) return u;
        approvedUser = { ...u, approvalStatus: 'approved' };
        return approvedUser;
      })
    );
    void syncApproveSecretary(userId);
    return approvedUser;
  };

  const handleLogout = () => {
    setRole(null);
    setCurrentUserId(null);
    setUserName('');
    setWorkerId(null);
  };

  const handleUpdateCredentials = (newPin?: string, newPassword?: string): boolean => {
    if (!currentUserId) return false;
    let found = false;
    setRegisteredUsers((prev) =>
      prev.map((u) => {
        if (u.id !== currentUserId) return u;
        found = true;
        return {
          ...u,
          pin: newPin || u.pin,
          password: newPassword || u.password,
        };
      })
    );
    if (found) {
      void syncUpdateUserCredentials(currentUserId, newPin, newPassword);
    }
    return found;
  };

  const handleLookupUser = async (
    targetRole: Role,
    phone: string
  ): Promise<RegisteredUser | null> => {
    const cleanPhone = phone.replace(/\s+/g, '').trim().toLowerCase();
    const remote = await fetchUserByPhoneFromSupabase(targetRole, cleanPhone);
    if (remote) {
      setRegisteredUsers((prev) => {
        const exists = prev.some((u) => u.id === remote.id);
        return exists ? prev.map((u) => (u.id === remote.id ? remote : u)) : [...prev, remote];
      });
      return remote;
    }
    return (
      registeredUsers.find(
        (u) =>
          (u.role === targetRole || (targetRole === 'villager' && u.role === 'worker')) &&
          u.identifier.replace(/\s+/g, '').trim().toLowerCase() === cleanPhone
      ) ?? null
    );
  };

  const handleResetCredentialsByPhone = (
    targetRole: Role,
    identifier: string,
    newPin?: string,
    newPassword?: string
  ): boolean => {
    const cleanPhone = identifier.replace(/\s+/g, '').trim().toLowerCase();
    let matchedId: string | null = null;
    setRegisteredUsers((prev) =>
      prev.map((u) => {
        const roleMatch =
          u.role === targetRole || (targetRole === 'villager' && u.role === 'worker');
        const phoneMatch = u.identifier.replace(/\s+/g, '').trim().toLowerCase() === cleanPhone;
        if (roleMatch && phoneMatch && !matchedId) {
          matchedId = u.id;
          return {
            ...u,
            pin: newPin || u.pin,
            password: newPassword || u.password,
          };
        }
        return u;
      })
    );
    if (matchedId) {
      void syncUpdateUserCredentials(matchedId, newPin, newPassword);
      return true;
    }
    return false;
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    void syncMarkAllNotificationsRead();
  };

  // Villager votes on completed work -> recalculates Honest Rating & status
  const handleSubmitVote = (
    resolutionId: string,
    voterName: string,
    stars: number,
    comment: string
  ) => {
    setResolutions((prev) =>
      prev.map((r) => {
        if (r.id !== resolutionId) return r;
        const updated: Resolution = {
          ...r,
          villagerVotes: [
            ...r.villagerVotes,
            {
              id: `vote-${Date.now()}`,
              voterName,
              stars,
              comment,
              date: new Date().toISOString().slice(0, 10),
            },
          ],
        };
        const rating = computeHonestRating(updated);
        if (updated.villagerVotes.length >= 2 && updated.aiEvaluation) {
          updated.status = rating.passed ? 'verified_done' : 'rework_required';
        }
        void syncResolution(updated);
        return updated;
      })
    );
  };

  // Official updates fund allocation & worker assignment
  const handleUpdateAllocation = (
    resId: string,
    allocatedFunds: number,
    assignedWorkerId: string | null
  ) => {
    const worker = workers.find((w) => w.id === assignedWorkerId) ?? null;

    setResolutions((prev) => {
      const next = prev.map((r) => {
        if (r.id !== resId) return r;
        const nextStatus: ResolutionStatus =
          r.status === 'unassigned' && worker ? 'in_progress' : r.status;
        const updated: Resolution = {
          ...r,
          allocatedFunds,
          assignedWorkerId: worker ? worker.id : null,
          assignedWorkerName: worker ? worker.name : null,
          status: nextStatus,
        };
        void syncResolution(updated);
        return updated;
      });

      const target = prev.find((r) => r.id === resId);
      if (target) {
        const villageTotalAllocated = next
          .filter((r) => r.villageId === target.villageId)
          .reduce((s, r) => s + r.allocatedFunds, 0);
        setVillages((vPrev) =>
          vPrev.map((v) => {
            if (v.id !== target.villageId) return v;
            const updatedVillage = { ...v, allocatedFunds: villageTotalAllocated };
            void syncVillage(updatedVillage);
            return updatedVillage;
          })
        );
      }

      return next;
    });
  };

  // Official pushes Gram Sabha whereabouts & pre-Sabha lacking PAI notice
  const handlePushSabhaNotice = (villageId: string, notice: GramSabhaNotice) => {
    setVillages((prev) =>
      prev.map((v) => {
        if (v.id !== villageId) return v;
        const updatedVillage = { ...v, nextSabha: notice };
        void syncVillage(updatedVillage);
        return updatedVillage;
      })
    );

    const newNotif: AppNotification = {
      id: `n-${Date.now()}`,
      villageId,
      type: notice.isTomorrow ? 'pai_lacking' : 'gram_sabha',
      message: {
        en: `${notice.isTomorrow ? 'Tomorrow Gram Sabha! ' : 'Gram Sabha Update: '}${notice.venue.en} (${notice.date} ${notice.time}) — Lacking PAI: ${notice.lackingPaiArea.en}`,
        ta: `${notice.isTomorrow ? 'நாளை கிராம சபை! ' : 'கிராம சபை அறிவிப்பு: '}${notice.venue.ta} (${notice.date} ${notice.time}) — குறைந்த PAI: ${notice.lackingPaiArea.ta}`,
        hi: `${notice.isTomorrow ? 'कल ग्राम सभा! ' : 'ग्राम सभा सूचना: '}${notice.venue.hi} (${notice.date} ${notice.time}) — कमजोर PAI: ${notice.lackingPaiArea.hi}`,
      },
      timestamp: 'Just now',
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
    void syncNotification(newNotif);
  };

  // Official sets resolution status
  const handleSetResolutionStatus = (resId: string, status: ResolutionStatus) => {
    setResolutions((prev) =>
      prev.map((r) => {
        if (r.id !== resId) return r;
        const updated: Resolution = {
          ...r,
          status,
          inRolloverPack: status === 'verified_done' ? false : r.inRolloverPack,
        };
        void syncResolution(updated);
        return updated;
      })
    );
  };

  // Official toggles rollover pack (max 5 per village)
  const handleToggleRollover = (resId: string) => {
    setResolutions((prev) => {
      const target = prev.find((r) => r.id === resId);
      if (!target) return prev;
      const currentPackCount = prev.filter(
        (r) => r.villageId === target.villageId && r.inRolloverPack
      ).length;
      if (!target.inRolloverPack && currentPackCount >= 5) {
        return prev;
      }
      return prev.map((r) => {
        if (r.id !== resId) return r;
        const nextInPack = !r.inRolloverPack;
        const updated: Resolution = {
          ...r,
          inRolloverPack: nextInPack,
          rolloverCount: nextInPack ? r.rolloverCount + 1 : r.rolloverCount,
          status: nextInPack ? 'rolled_over' : 'rework_required',
        };
        void syncResolution(updated);
        return updated;
      });
    });
  };

  // Official imports Sabha Saar MoM text into classified resolutions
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
    void syncResolutionsBulk(created);
  };

  // Worker uploads 3-stage geotagged photo
  const handleUploadStagePhoto = (resId: string, photo: GeotagPhoto) => {
    setResolutions((prev) =>
      prev.map((r) => {
        if (r.id !== resId) return r;
        const updated: Resolution = {
          ...r,
          photos: { ...r.photos, [photo.stage]: photo },
        };
        void syncResolution(updated);
        return updated;
      })
    );
  };

  // Worker submits completed work -> AI evaluation + notify villagers
  const handleSubmitWorkCompleted = (resId: string) => {
    let completedTitle = '';
    let targetVillageId = activeVillage.id;

    setResolutions((prev) =>
      prev.map((r) => {
        if (r.id !== resId) return r;
        completedTitle = r.title.en;
        targetVillageId = r.villageId;
        const { before, under_working, after } = r.photos;
        const allGeofenced = Boolean(
          before?.geofenceValid && under_working?.geofenceValid && after?.geofenceValid
        );
        const aiEvaluation = runAiPhotoComparison(
          Boolean(before),
          Boolean(under_working),
          Boolean(after),
          allGeofenced
        );
        const updated: Resolution = {
          ...r,
          status: 'awaiting_verification',
          aiEvaluation,
        };
        void syncResolution(updated);
        return updated;
      })
    );

    const newNotif: AppNotification = {
      id: `n-${Date.now()}`,
      villageId: targetVillageId,
      type: 'work_completed',
      message: {
        en: `Work completed: "${completedTitle}". Tap Vote on Works to rate 1–5 stars!`,
        ta: `பணி முடிந்தது: "${completedTitle}". நட்சத்திர மதிப்பீடு அளிக்கவும்!`,
        hi: `कार्य पूर्ण हुआ: "${completedTitle}"। कृपया 1-5 सितारों से रेटिंग दें!`,
      },
      timestamp: 'Just now',
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
    void syncNotification(newNotif);
  };

  const handleSendNodalNote = (villageId: string, subject: string, message: string) => {
    const formatted = `[Nodal Officer · ${subject}] ${message}`;
    const newNotif: AppNotification = {
      id: `n-${Date.now()}`,
      villageId,
      type: 'pai_lacking',
      message: {
        en: formatted,
        ta: formatted,
        hi: formatted,
      },
      timestamp: new Date().toLocaleString(),
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
    void syncNotification(newNotif);
  };

  return (
    <div className="gk-shell">
      <TopBar
        language={language}
        onChangeLanguage={setLanguage}
        role={role}
        villages={villages}
        selectedVillageId={selectedVillageId}
        notifications={notifications}
        onMarkAllRead={handleMarkAllRead}
      />

      <main className="gk-container">
        {!role ? (
          <LoginView
            language={language}
            villages={villages}
            workers={workers}
            registeredUsers={registeredUsers}
            onLogin={handleLogin}
            onRegister={handleRegister}
            onApproveSecretary={handleApproveSecretary}
            onResetCredentials={handleResetCredentialsByPhone}
            onLookupUser={handleLookupUser}
          />
        ) : (
          <>
            {role === 'villager' && (
              <VillagerPortal
                language={language}
                userName={userName}
                village={activeVillage}
                resolutions={resolutions}
                onSubmitVote={handleSubmitVote}
                onInspectPhotos={setInspectedResolution}
                onChangeLanguage={setLanguage}
                onLogout={handleLogout}
                onUpdateCredentials={handleUpdateCredentials}
                onSwitchDualRole={
                  workerId ? () => setRole('worker') : undefined
                }
              />
            )}

            {role === 'official' && (
              <OfficialPortal
                language={language}
                village={activeVillage}
                resolutions={resolutions}
                workers={workers}
                notifications={notifications}
                onUpdateAllocation={handleUpdateAllocation}
                onPushSabhaNotice={handlePushSabhaNotice}
                onSetResolutionStatus={handleSetResolutionStatus}
                onToggleRollover={handleToggleRollover}
                onImportMoMResolutions={handleImportMoMResolutions}
                onInspectPhotos={setInspectedResolution}
              />
            )}

            {role === 'nodal' && (
              <NodalOfficerPortal
                language={language}
                userName={userName}
                villages={villages}
                resolutions={resolutions}
                notifications={notifications}
                onInspectPhotos={setInspectedResolution}
                onSendNodalNote={handleSendNodalNote}
                onChangeLanguage={setLanguage}
                onLogout={handleLogout}
                onUpdateCredentials={handleUpdateCredentials}
              />
            )}

            {role === 'worker' && workerId && (
              <WorkerPortal
                language={language}
                workerId={workerId}
                workerName={userName}
                village={activeVillage}
                resolutions={resolutions}
                onUploadStagePhoto={handleUploadStagePhoto}
                onSubmitWorkCompleted={handleSubmitWorkCompleted}
                onChangeLanguage={setLanguage}
                onLogout={handleLogout}
                onUpdateCredentials={handleUpdateCredentials}
                onSwitchDualRole={() => setRole('villager')}
              />
            )}
          </>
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

export default App;
