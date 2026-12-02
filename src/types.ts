export type Language = 'en' | 'ta' | 'hi';

export type Role = 'villager' | 'official' | 'nodal' | 'worker';

export type LocalizedText = {
  en: string;
  ta: string;
  hi: string;
};

export type PhotoStage = 'before' | 'under_working' | 'after';

export type ResolutionStatus =
  | 'unassigned'
  | 'in_progress'
  | 'awaiting_verification'
  | 'verified_done'
  | 'rework_required'
  | 'rolled_over';

export interface GeotagPhoto {
  stage: PhotoStage;
  dataUrl: string;
  lat: number;
  lng: number;
  timestamp: string;
  locationName: string;
  geofenceValid: boolean;
}

export interface VillagerVote {
  id: string;
  voterName: string;
  stars: number; // 1 to 5
  comment: string;
  date: string;
}

export interface AiEvaluation {
  scorePercent: number; // 0 to 100
  geotagVerified: boolean;
  summary: LocalizedText;
}

export interface Resolution {
  id: string;
  villageId: string;
  title: LocalizedText;
  description: LocalizedText;
  category: string;
  sabhaDate: string;
  sabhaSource: string;
  priorityStars: number; // 1 to 5
  allocatedFunds: number;
  spentFunds: number;
  assignedWorkerId: string | null;
  assignedWorkerName: string | null;
  status: ResolutionStatus;
  photos: {
    before?: GeotagPhoto;
    under_working?: GeotagPhoto;
    after?: GeotagPhoto;
  };
  aiEvaluation: AiEvaluation | null;
  villagerVotes: VillagerVote[];
  rolloverCount: number;
  inRolloverPack: boolean;
}

export interface PaiIndicator {
  key: string;
  label: LocalizedText;
  score: number;
  maxScore: number;
  isLacking: boolean;
}

export interface GramSabhaNotice {
  date: string;
  time: string;
  venue: LocalizedText;
  isTomorrow: boolean;
  lackingPaiArea: LocalizedText;
  manualMessage: LocalizedText;
  publishedAt: string;
}

export interface Village {
  id: string;
  name: LocalizedText;
  district: string;
  block: string;
  state: string;
  paiScore: number;
  paiIndicators: PaiIndicator[];
  totalFunds: number;
  allocatedFunds: number;
  spentFunds: number;
  centerLat: number;
  centerLng: number;
  nextSabha: GramSabhaNotice;
}

export interface ComplaintSubmission {
  id: string;
  villageId: string;
  villagerName: string;
  issueTitle: string;
  paiTheme: string;
  createdAt: string;
}

export interface WorkerProfile {
  id: string;
  name: string;
  trade: string;
  villageId: string;
  phone: string;
}

export interface RegisteredUser {
  id: string;
  role: Role;
  fullName: string;
  identifier: string;
  pin: string;
  password?: string;
  villageId: string;
  district?: string;
  block?: string;
  state?: string;
  panchayatLevel?: string;
  habitation?: string;
  tradeOrDesignation?: string;
  optedAsWorker?: boolean;
  approvalStatus?: 'approved' | 'pending_president';
  workerId?: string;
  createdAt: string;
}

export interface AppNotification {
  id: string;
  villageId: string;
  type: 'work_completed' | 'gram_sabha' | 'pai_lacking' | 'rework';
  message: LocalizedText;
  timestamp: string;
  read: boolean;
}
