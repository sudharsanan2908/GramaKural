import type {
  AppNotification,
  RegisteredUser,
  Resolution,
  Role,
  Village,
  WorkerProfile,
} from '../types';
import { isSupabaseConfigured, supabase } from './supabase';

/* ---------- Row <-> App Type Mappers ---------- */

interface VillageRow {
  id: string;
  name: Village['name'];
  district: string;
  block: string;
  state: string;
  pai_score: number;
  pai_indicators: Village['paiIndicators'];
  total_funds: number;
  allocated_funds: number;
  spent_funds: number;
  center_lat: number;
  center_lng: number;
  next_sabha: Village['nextSabha'];
}

interface WorkerRow {
  id: string;
  name: string;
  trade: string;
  village_id: string;
  phone: string;
}

interface UserRow {
  id: string;
  role: RegisteredUser['role'];
  full_name: string;
  identifier: string;
  pin: string;
  password: string | null;
  village_id: string;
  district: string | null;
  block: string | null;
  state: string | null;
  panchayat_level: string | null;
  habitation: string | null;
  trade_or_designation: string | null;
  opted_as_worker: boolean;
  approval_status: RegisteredUser['approvalStatus'] | null;
  worker_id: string | null;
  created_at: string;
}

interface ResolutionRow {
  id: string;
  village_id: string;
  title: Resolution['title'];
  description: Resolution['description'];
  category: string;
  sabha_date: string;
  sabha_source: string;
  priority_stars: number;
  allocated_funds: number;
  spent_funds: number;
  assigned_worker_id: string | null;
  assigned_worker_name: string | null;
  status: Resolution['status'];
  photos: Resolution['photos'];
  ai_evaluation: Resolution['aiEvaluation'];
  villager_votes: Resolution['villagerVotes'];
  rollover_count: number;
  in_rollover_pack: boolean;
}

interface NotificationRow {
  id: string;
  village_id: string;
  type: AppNotification['type'];
  message: AppNotification['message'];
  timestamp: string;
  read: boolean;
}

const toVillageRow = (v: Village): VillageRow => ({
  id: v.id,
  name: v.name,
  district: v.district,
  block: v.block,
  state: v.state,
  pai_score: v.paiScore,
  pai_indicators: v.paiIndicators,
  total_funds: v.totalFunds,
  allocated_funds: v.allocatedFunds,
  spent_funds: v.spentFunds,
  center_lat: v.centerLat,
  center_lng: v.centerLng,
  next_sabha: v.nextSabha,
});

const fromVillageRow = (r: VillageRow): Village => ({
  id: r.id,
  name: r.name,
  district: r.district,
  block: r.block,
  state: r.state,
  paiScore: Number(r.pai_score),
  paiIndicators: r.pai_indicators,
  totalFunds: Number(r.total_funds),
  allocatedFunds: Number(r.allocated_funds),
  spentFunds: Number(r.spent_funds),
  centerLat: r.center_lat,
  centerLng: r.center_lng,
  nextSabha: r.next_sabha,
});

const toWorkerRow = (w: WorkerProfile): WorkerRow => ({
  id: w.id,
  name: w.name,
  trade: w.trade,
  village_id: w.villageId,
  phone: w.phone,
});

const fromWorkerRow = (r: WorkerRow): WorkerProfile => ({
  id: r.id,
  name: r.name,
  trade: r.trade,
  villageId: r.village_id,
  phone: r.phone,
});

const toUserRow = (u: RegisteredUser): UserRow => ({
  id: u.id,
  role: u.role,
  full_name: u.fullName,
  identifier: u.identifier,
  pin: u.pin,
  password: u.password ?? null,
  village_id: u.villageId,
  district: u.district ?? null,
  block: u.block ?? null,
  state: u.state ?? null,
  panchayat_level: u.panchayatLevel ?? null,
  habitation: u.habitation ?? null,
  trade_or_designation: u.tradeOrDesignation ?? null,
  opted_as_worker: Boolean(u.optedAsWorker),
  approval_status: u.approvalStatus ?? null,
  worker_id: u.workerId ?? null,
  created_at: u.createdAt,
});

const fromUserRow = (r: UserRow): RegisteredUser => ({
  id: r.id,
  role: r.role,
  fullName: r.full_name,
  identifier: r.identifier,
  pin: r.pin,
  password: r.password ?? undefined,
  villageId: r.village_id,
  district: r.district ?? undefined,
  block: r.block ?? undefined,
  state: r.state ?? undefined,
  panchayatLevel: r.panchayat_level ?? undefined,
  habitation: r.habitation ?? undefined,
  tradeOrDesignation: r.trade_or_designation ?? undefined,
  optedAsWorker: r.opted_as_worker,
  approvalStatus: r.approval_status ?? undefined,
  workerId: r.worker_id ?? undefined,
  createdAt: r.created_at,
});

const toResolutionRow = (res: Resolution): ResolutionRow => ({
  id: res.id,
  village_id: res.villageId,
  title: res.title,
  description: res.description,
  category: res.category,
  sabha_date: res.sabhaDate,
  sabha_source: res.sabhaSource,
  priority_stars: res.priorityStars,
  allocated_funds: res.allocatedFunds,
  spent_funds: res.spentFunds,
  assigned_worker_id: res.assignedWorkerId,
  assigned_worker_name: res.assignedWorkerName,
  status: res.status,
  photos: res.photos,
  ai_evaluation: res.aiEvaluation,
  villager_votes: res.villagerVotes,
  rollover_count: res.rolloverCount,
  in_rollover_pack: res.inRolloverPack,
});

const fromResolutionRow = (r: ResolutionRow): Resolution => ({
  id: r.id,
  villageId: r.village_id,
  title: r.title,
  description: r.description,
  category: r.category,
  sabhaDate: r.sabha_date,
  sabhaSource: r.sabha_source,
  priorityStars: r.priority_stars,
  allocatedFunds: Number(r.allocated_funds),
  spentFunds: Number(r.spent_funds),
  assignedWorkerId: r.assigned_worker_id,
  assignedWorkerName: r.assigned_worker_name,
  status: r.status,
  photos: r.photos ?? {},
  aiEvaluation: r.ai_evaluation,
  villagerVotes: r.villager_votes ?? [],
  rolloverCount: r.rollover_count,
  inRolloverPack: r.in_rollover_pack,
});

const toNotificationRow = (n: AppNotification): NotificationRow => ({
  id: n.id,
  village_id: n.villageId,
  type: n.type,
  message: n.message,
  timestamp: n.timestamp,
  read: n.read,
});

const fromNotificationRow = (r: NotificationRow): AppNotification => ({
  id: r.id,
  villageId: r.village_id,
  type: r.type,
  message: r.message,
  timestamp: r.timestamp,
  read: r.read,
});

/* ---------- Public Sync API ---------- */

export interface HydratedState {
  villages: Village[];
  workers: WorkerProfile[];
  registeredUsers: RegisteredUser[];
  resolutions: Resolution[];
  notifications: AppNotification[];
}

export async function fetchOrSeedSupabaseState(
  fallback: HydratedState
): Promise<HydratedState | null> {
  if (!isSupabaseConfigured || !supabase) return null;

  try {
    const [vRes, wRes, uRes, rRes, nRes] = await Promise.all([
      supabase.from('villages').select('*'),
      supabase.from('workers').select('*'),
      supabase.from('registered_users').select('*'),
      supabase.from('resolutions').select('*'),
      supabase.from('notifications').select('*').order('created_at', { ascending: false }),
    ]);

    if (vRes.error || wRes.error || uRes.error || rRes.error || nRes.error) {
      console.warn('Supabase fetch error:', {
        villages: vRes.error?.message,
        workers: wRes.error?.message,
        users: uRes.error?.message,
        resolutions: rRes.error?.message,
        notifications: nRes.error?.message,
      });
      return null;
    }

    const existingVillages =
      vRes.data && vRes.data.length > 0
        ? (vRes.data as VillageRow[]).map(fromVillageRow)
        : [];
    const existingIds = new Set(existingVillages.map((v) => v.id));
    const missingVillages = fallback.villages.filter((v) => !existingIds.has(v.id));
    if (missingVillages.length > 0) {
      await supabase.from('villages').upsert(missingVillages.map(toVillageRow));
    }
    const villages =
      existingVillages.length > 0 ? [...existingVillages, ...missingVillages] : fallback.villages;

    const workers =
      wRes.data && wRes.data.length > 0
        ? (wRes.data as WorkerRow[]).map(fromWorkerRow)
        : fallback.workers;
    if (!wRes.data || wRes.data.length === 0) {
      await supabase.from('workers').upsert(fallback.workers.map(toWorkerRow));
    }

    const registeredUsers =
      uRes.data && uRes.data.length > 0
        ? (uRes.data as UserRow[]).map(fromUserRow)
        : fallback.registeredUsers;
    if (!uRes.data || uRes.data.length === 0) {
      await supabase.from('registered_users').upsert(fallback.registeredUsers.map(toUserRow));
    }

    const resolutions =
      rRes.data && rRes.data.length > 0
        ? (rRes.data as ResolutionRow[]).map(fromResolutionRow)
        : fallback.resolutions;
    if (!rRes.data || rRes.data.length === 0) {
      await supabase.from('resolutions').upsert(fallback.resolutions.map(toResolutionRow));
    }

    const notifications =
      nRes.data && nRes.data.length > 0
        ? (nRes.data as NotificationRow[]).map(fromNotificationRow)
        : fallback.notifications;
    if (!nRes.data || nRes.data.length === 0) {
      await supabase.from('notifications').upsert(fallback.notifications.map(toNotificationRow));
    }

    return { villages, workers, registeredUsers, resolutions, notifications };
  } catch (err) {
    console.warn('Supabase connection failed, using local state:', err);
    return null;
  }
}

export async function syncRegisterUser(
  user: RegisteredUser,
  worker?: WorkerProfile
): Promise<boolean> {
  if (!isSupabaseConfigured || !supabase) return false;
  const { error: uErr } = await supabase.from('registered_users').upsert(toUserRow(user));
  if (uErr) {
    console.warn('Supabase user registration sync failed:', uErr.message);
    return false;
  }

  if (worker) {
    const { error: wErr } = await supabase.from('workers').upsert(toWorkerRow(worker));
    if (wErr) console.warn('Supabase worker sync failed:', wErr.message);
  }
  return true;
}

export async function fetchUserByPhoneFromSupabase(
  role: Role,
  rawPhone: string
): Promise<RegisteredUser | null> {
  if (!isSupabaseConfigured || !supabase) return null;
  const cleanPhone = rawPhone.replace(/\s+/g, '').trim().toLowerCase();
  if (!cleanPhone) return null;

  const { data, error } = await supabase.from('registered_users').select('*');
  if (error || !data) {
    if (error) console.warn('Supabase user lookup failed:', error.message);
    return null;
  }

  const users = (data as UserRow[]).map(fromUserRow);
  return (
    users.find(
      (u) =>
        (u.role === role || (role === 'villager' && u.role === 'worker')) &&
        u.identifier.replace(/\s+/g, '').trim().toLowerCase() === cleanPhone
    ) ?? null
  );
}

export async function syncApproveSecretary(userId: string): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  const { error } = await supabase
    .from('registered_users')
    .update({ approval_status: 'approved' })
    .eq('id', userId);
  if (error) console.warn('Supabase secretary approval sync failed:', error.message);
}

export async function syncUpdateUserCredentials(
  userId: string,
  pin?: string,
  password?: string
): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  const patch: { pin?: string; password?: string } = {};
  if (pin) patch.pin = pin;
  if (password) patch.password = password;
  if (Object.keys(patch).length === 0) return;

  const { error } = await supabase
    .from('registered_users')
    .update(patch)
    .eq('id', userId);
  if (error) console.warn('Supabase credentials update failed:', error.message);
}

export async function syncVillage(village: Village): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  const { error } = await supabase.from('villages').upsert(toVillageRow(village));
  if (error) console.warn('Supabase village sync failed:', error.message);
}

export async function syncResolution(resolution: Resolution): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  const { error } = await supabase.from('resolutions').upsert(toResolutionRow(resolution));
  if (error) console.warn('Supabase resolution sync failed:', error.message);
}

export async function syncResolutionsBulk(resolutions: Resolution[]): Promise<void> {
  if (!isSupabaseConfigured || !supabase || resolutions.length === 0) return;
  const { error } = await supabase
    .from('resolutions')
    .upsert(resolutions.map(toResolutionRow));
  if (error) console.warn('Supabase bulk resolutions sync failed:', error.message);
}

export async function syncNotification(notification: AppNotification): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  const { error } = await supabase.from('notifications').upsert(toNotificationRow(notification));
  if (error) console.warn('Supabase notification sync failed:', error.message);
}

export async function syncMarkAllNotificationsRead(): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  const { error } = await supabase
    .from('notifications')
    .update({ read: true })
    .eq('read', false);
  if (error) console.warn('Supabase mark-read sync failed:', error.message);
}
