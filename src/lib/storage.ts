import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  db,
  handleFirestoreError,
  isFirebaseConfigured,
  OperationType,
} from './firebase';
import { INITIAL_VIDEOS, VideoCategory, VideoItem } from '../data/videos';

const LS_KEYS = {
  videos: 'glowwithgargi_videos_v1',
  subscribers: 'glowwithgargi_subscribers_v1',
  messages: 'glowwithgargi_messages_v1',
  bookings: 'glowwithgargi_bookings_v1',
};

export interface SubscriberRecord {
  id: string;
  email: string;
  source: 'home-newsletter' | 'footer-newsletter' | 'tarot-page';
  createdAt: string;
}

export type ContactTopic =
  | 'General Inquiry'
  | 'Video Suggestion'
  | 'Collaboration'
  | 'Reading Question'
  | 'Feedback';

export type MessageStatus = 'new' | 'reviewed' | 'archived';

export interface MessageRecord {
  id: string;
  name: string;
  email: string;
  topic: ContactTopic;
  message: string;
  status: MessageStatus;
  createdAt: string;
}

export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'declined';

export interface BookingRecord {
  id: string;
  serviceId: 'tarot-reading' | 'deep-life-spread' | 'student-clarity';
  serviceName: string;
  name: string;
  email: string;
  preferredDate: string;
  preferredSlot: 'Morning' | 'Afternoon' | 'Evening';
  format: 'Video Call' | 'Voice Note' | 'Written PDF';
  notes?: string;
  status: BookingStatus;
  createdAt: string;
}

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]+$/;
export const DURATION_REGEX = /^[0-9]{1,2}:[0-9]{2}(:[0-9]{2})?$/;
export const DATE_REGEX = /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/;

export function isValidYouTubeId(id: string): boolean {
  return id.length >= 5 && id.length <= 32 && YOUTUBE_ID_REGEX.test(id);
}

/**
 * Helper to extract a clean YouTube ID if the user pastes either a full YouTube URL or a bare ID.
 */
export function extractYouTubeId(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return '';
  if (/^[a-zA-Z0-9_-]{5,32}$/.test(trimmed)) return trimmed;
  try {
    const url = new URL(trimmed);
    if (url.hostname.includes('youtu.be')) {
      return url.pathname.replace('/', '').slice(0, 32);
    }
    const v = url.searchParams.get('v');
    if (v) return v.slice(0, 32);
    const parts = url.pathname.split('/').filter(Boolean);
    const embedIdx = parts.indexOf('embed');
    if (embedIdx >= 0 && parts[embedIdx + 1]) return parts[embedIdx + 1].slice(0, 32);
    const shortsIdx = parts.indexOf('shorts');
    if (shortsIdx >= 0 && parts[shortsIdx + 1]) return parts[shortsIdx + 1].slice(0, 32);
  } catch {
    return trimmed;
  }
  return trimmed;
}

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota or storage unavailability in private browsers
  }
}

function timestampToIso(val: unknown): string {
  if (val && typeof val === 'object' && 'toDate' in val && typeof (val as { toDate: () => Date }).toDate === 'function') {
    return (val as { toDate: () => Date }).toDate().toISOString();
  }
  if (typeof val === 'string') return val;
  return new Date().toISOString();
}

/**
 * Loads videos: merges Firestore-managed videos with INITIAL_VIDEOS from src/data/videos.ts.
 * If Firestore is unavailable, merges any localStorage additions gracefully.
 */
export async function fetchAllVideos(): Promise<VideoItem[]> {
  if (!isFirebaseConfigured) {
    const localAdded = readLocal<VideoItem[]>(LS_KEYS.videos, []);
    return mergeVideos(localAdded, INITIAL_VIDEOS);
  }

  try {
    const q = query(
      collection(db, 'videos'),
      orderBy('date', 'desc'),
      limit(50)
    );
    const snapshot = await getDocs(q);
    const remoteVideos: VideoItem[] = snapshot.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        title: String(data.title || ''),
        youtubeId: String(data.youtubeId || ''),
        duration: String(data.duration || ''),
        category: data.category as VideoCategory,
        date: String(data.date || ''),
        description: data.description ? String(data.description) : undefined,
        thumbnailUrl: data.thumbnailUrl ? String(data.thumbnailUrl) : undefined,
        featured: Boolean(data.featured),
        isRemote: true,
      };
    });
    return mergeVideos(remoteVideos, INITIAL_VIDEOS);
  } catch (err) {
    // Public fallback so visitors still see the creator's video catalog even if offline
    console.warn('Loading videos from local data file:', err);
    const localAdded = readLocal<VideoItem[]>(LS_KEYS.videos, []);
    return mergeVideos(localAdded, INITIAL_VIDEOS);
  }
}

function mergeVideos(primary: VideoItem[], base: VideoItem[]): VideoItem[] {
  const seen = new Set(primary.map((v) => v.youtubeId));
  const merged = [...primary, ...base.filter((v) => !seen.has(v.youtubeId))];
  return merged.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export async function addVideoRecord(input: {
  title: string;
  youtubeId: string;
  duration: string;
  category: VideoCategory;
  date: string;
  description?: string;
  thumbnailUrl?: string;
  featured?: boolean;
}): Promise<VideoItem> {
  const cleanTitle = input.title.trim().slice(0, 140);
  const cleanYoutubeId = extractYouTubeId(input.youtubeId).slice(0, 32);
  const cleanDuration = input.duration.trim().slice(0, 12);
  const cleanDate = input.date.trim().slice(0, 10);

  if (!isFirebaseConfigured) {
    const newItem: VideoItem = {
      id: `local-${Date.now()}`,
      title: cleanTitle,
      youtubeId: cleanYoutubeId,
      duration: cleanDuration,
      category: input.category,
      date: cleanDate,
      description: input.description?.trim().slice(0, 500) || undefined,
      thumbnailUrl: input.thumbnailUrl?.trim().slice(0, 300) || undefined,
      featured: Boolean(input.featured),
      isRemote: false,
    };
    const existing = readLocal<VideoItem[]>(LS_KEYS.videos, []);
    writeLocal(LS_KEYS.videos, [newItem, ...existing]);
    return newItem;
  }

  const payload: Record<string, unknown> = {
    title: cleanTitle,
    youtubeId: cleanYoutubeId,
    duration: cleanDuration,
    category: input.category,
    date: cleanDate,
    featured: Boolean(input.featured),
    createdAt: serverTimestamp(),
  };
  if (input.description?.trim()) payload.description = input.description.trim().slice(0, 500);
  if (input.thumbnailUrl?.trim()) payload.thumbnailUrl = input.thumbnailUrl.trim().slice(0, 300);

  try {
    const ref = await addDoc(collection(db, 'videos'), payload);
    return {
      id: ref.id,
      title: cleanTitle,
      youtubeId: cleanYoutubeId,
      duration: cleanDuration,
      category: input.category,
      date: cleanDate,
      description: input.description?.trim().slice(0, 500) || undefined,
      thumbnailUrl: input.thumbnailUrl?.trim().slice(0, 300) || undefined,
      featured: Boolean(input.featured),
      isRemote: true,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'videos');
  }
}

export async function deleteVideoRecord(video: VideoItem): Promise<void> {
  if (!isFirebaseConfigured || !video.isRemote) {
    const existing = readLocal<VideoItem[]>(LS_KEYS.videos, []);
    writeLocal(
      LS_KEYS.videos,
      existing.filter((v) => v.id !== video.id)
    );
    return;
  }

  try {
    await deleteDoc(doc(db, 'videos', video.id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `videos/${video.id}`);
  }
}

/**
 * Newsletter subscription submission.
 *
 * HOW TO CONNECT AN EMAIL SERVICE LATER:
 * 1. Create a Cloud Function triggered by Firestore `onDocumentCreated('subscribers/{id}')`
 *    or call your email provider's backend endpoint (Mailchimp, ConvertKit/Kit, Resend, Brevo).
 * 2. Never put secret API keys inside frontend React code—always call them from a server route
 *    (e.g. `POST /api/newsletter`) or Firebase Function.
 * 3. After `addDoc` succeeds below, forward `{ email, source }` to your provider to send a
 *    welcome email and confirm double opt-in.
 */
export async function submitNewsletterSubscriber(
  rawEmail: string,
  source: SubscriberRecord['source'] = 'home-newsletter'
): Promise<{ storage: 'firestore' | 'localStorage' }> {
  const email = rawEmail.trim().toLowerCase().slice(0, 160);
  if (!EMAIL_REGEX.test(email)) {
    throw new Error('Please enter a valid email address.');
  }

  if (!isFirebaseConfigured) {
    const list = readLocal<SubscriberRecord[]>(LS_KEYS.subscribers, []);
    if (list.some((item) => item.email === email)) {
      throw new Error('This email is already subscribed.');
    }
    writeLocal(LS_KEYS.subscribers, [
      { id: `sub-${Date.now()}`, email, source, createdAt: new Date().toISOString() },
      ...list,
    ]);
    return { storage: 'localStorage' };
  }

  try {
    await addDoc(collection(db, 'subscribers'), {
      email,
      source,
      createdAt: serverTimestamp(),
    });
    return { storage: 'firestore' };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'subscribers');
  }
}

/**
 * Contact form submission.
 *
 * HOW TO CONNECT AN EMAIL NOTIFICATION LATER:
 * 1. Trigger a Firebase Function on `messages/{messageId}` creation, OR add a server endpoint
 *    `POST /api/contact` that forwards the inquiry via Resend / SendGrid / SMTP.
 * 2. Keep recipient secrets and SMTP/API credentials in server environment variables.
 */
export async function submitContactMessage(input: {
  name: string;
  email: string;
  topic: ContactTopic;
  message: string;
}): Promise<{ storage: 'firestore' | 'localStorage' }> {
  const name = input.name.trim().slice(0, 100);
  const email = input.email.trim().toLowerCase().slice(0, 160);
  const message = input.message.trim().slice(0, 2000);

  if (name.length < 2) throw new Error('Please enter your name (at least 2 characters).');
  if (!EMAIL_REGEX.test(email)) throw new Error('Please enter a valid email address.');
  if (message.length < 10) throw new Error('Please write a message of at least 10 characters.');

  if (!isFirebaseConfigured) {
    const list = readLocal<MessageRecord[]>(LS_KEYS.messages, []);
    writeLocal(LS_KEYS.messages, [
      {
        id: `msg-${Date.now()}`,
        name,
        email,
        topic: input.topic,
        message,
        status: 'new',
        createdAt: new Date().toISOString(),
      },
      ...list,
    ]);
    return { storage: 'localStorage' };
  }

  try {
    await addDoc(collection(db, 'messages'), {
      name,
      email,
      topic: input.topic,
      message,
      status: 'new',
      createdAt: serverTimestamp(),
    });
    return { storage: 'firestore' };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'messages');
  }
}

export async function fetchSubscribersAdmin(): Promise<SubscriberRecord[]> {
  if (!isFirebaseConfigured) {
    return readLocal<SubscriberRecord[]>(LS_KEYS.subscribers, []);
  }
  try {
    const q = query(collection(db, 'subscribers'), limit(100));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          email: String(data.email || ''),
          source: (data.source || 'home-newsletter') as SubscriberRecord['source'],
          createdAt: timestampToIso(data.createdAt),
        };
      })
      .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'subscribers');
  }
}

export async function deleteSubscriberAdmin(id: string): Promise<void> {
  if (!isFirebaseConfigured) {
    const list = readLocal<SubscriberRecord[]>(LS_KEYS.subscribers, []);
    writeLocal(
      LS_KEYS.subscribers,
      list.filter((s) => s.id !== id)
    );
    return;
  }
  try {
    await deleteDoc(doc(db, 'subscribers', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `subscribers/${id}`);
  }
}

export async function fetchMessagesAdmin(): Promise<MessageRecord[]> {
  if (!isFirebaseConfigured) {
    return readLocal<MessageRecord[]>(LS_KEYS.messages, []);
  }
  try {
    const q = query(collection(db, 'messages'), limit(100));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          name: String(data.name || ''),
          email: String(data.email || ''),
          topic: (data.topic || 'General Inquiry') as ContactTopic,
          message: String(data.message || ''),
          status: (data.status || 'new') as MessageStatus,
          createdAt: timestampToIso(data.createdAt),
        };
      })
      .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'messages');
  }
}

export async function updateMessageStatusAdmin(
  id: string,
  status: MessageStatus
): Promise<void> {
  if (!isFirebaseConfigured) {
    const list = readLocal<MessageRecord[]>(LS_KEYS.messages, []);
    writeLocal(
      LS_KEYS.messages,
      list.map((m) => (m.id === id ? { ...m, status } : m))
    );
    return;
  }
  try {
    await updateDoc(doc(db, 'messages', id), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `messages/${id}`);
  }
}

export async function deleteMessageAdmin(id: string): Promise<void> {
  if (!isFirebaseConfigured) {
    const list = readLocal<MessageRecord[]>(LS_KEYS.messages, []);
    writeLocal(
      LS_KEYS.messages,
      list.filter((m) => m.id !== id)
    );
    return;
  }
  try {
    await deleteDoc(doc(db, 'messages', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `messages/${id}`);
  }
}

/**
 * Reading session booking request submission.
 *
 * HOW TO CONNECT EMAIL CONFIRMATIONS LATER:
 * Forward `{ name, email, serviceName, preferredDate, preferredSlot, format }` from a
 * Cloud Function or server route (`POST /api/bookings`) to send confirmation emails.
 */
export async function submitBookingRequest(input: {
  serviceId: BookingRecord['serviceId'];
  serviceName: string;
  name: string;
  email: string;
  preferredDate: string;
  preferredSlot: BookingRecord['preferredSlot'];
  format: BookingRecord['format'];
  notes?: string;
}): Promise<{ storage: 'firestore' | 'localStorage' }> {
  const name = input.name.trim().slice(0, 100);
  const email = input.email.trim().toLowerCase().slice(0, 160);
  const notes = input.notes?.trim().slice(0, 1000) || '';

  if (name.length < 2) throw new Error('Please enter your name (at least 2 characters).');
  if (!EMAIL_REGEX.test(email)) throw new Error('Please enter a valid email address.');
  if (!DATE_REGEX.test(input.preferredDate)) throw new Error('Please select a preferred date.');

  if (!isFirebaseConfigured) {
    const list = readLocal<BookingRecord[]>(LS_KEYS.bookings, []);
    writeLocal(LS_KEYS.bookings, [
      {
        id: `bk-${Date.now()}`,
        serviceId: input.serviceId,
        serviceName: input.serviceName.slice(0, 100),
        name,
        email,
        preferredDate: input.preferredDate,
        preferredSlot: input.preferredSlot,
        format: input.format,
        notes: notes || undefined,
        status: 'pending',
        createdAt: new Date().toISOString(),
      },
      ...list,
    ]);
    return { storage: 'localStorage' };
  }

  const payload: Record<string, unknown> = {
    serviceId: input.serviceId,
    serviceName: input.serviceName.slice(0, 100),
    name,
    email,
    preferredDate: input.preferredDate,
    preferredSlot: input.preferredSlot,
    format: input.format,
    status: 'pending',
    createdAt: serverTimestamp(),
  };
  if (notes) payload.notes = notes;

  try {
    await addDoc(collection(db, 'bookings'), payload);
    return { storage: 'firestore' };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'bookings');
  }
}

export async function fetchBookingsAdmin(): Promise<BookingRecord[]> {
  if (!isFirebaseConfigured) {
    return readLocal<BookingRecord[]>(LS_KEYS.bookings, []);
  }
  try {
    const q = query(collection(db, 'bookings'), limit(100));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          serviceId: data.serviceId as BookingRecord['serviceId'],
          serviceName: String(data.serviceName || ''),
          name: String(data.name || ''),
          email: String(data.email || ''),
          preferredDate: String(data.preferredDate || ''),
          preferredSlot: (data.preferredSlot || 'Evening') as BookingRecord['preferredSlot'],
          format: (data.format || 'Video Call') as BookingRecord['format'],
          notes: data.notes ? String(data.notes) : undefined,
          status: (data.status || 'pending') as BookingStatus,
          createdAt: timestampToIso(data.createdAt),
        };
      })
      .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'bookings');
  }
}

export async function updateBookingStatusAdmin(
  id: string,
  status: BookingStatus
): Promise<void> {
  if (!isFirebaseConfigured) {
    const list = readLocal<BookingRecord[]>(LS_KEYS.bookings, []);
    writeLocal(
      LS_KEYS.bookings,
      list.map((b) => (b.id === id ? { ...b, status } : b))
    );
    return;
  }
  try {
    await updateDoc(doc(db, 'bookings', id), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `bookings/${id}`);
  }
}

export async function deleteBookingAdmin(id: string): Promise<void> {
  if (!isFirebaseConfigured) {
    const list = readLocal<BookingRecord[]>(LS_KEYS.bookings, []);
    writeLocal(
      LS_KEYS.bookings,
      list.filter((b) => b.id !== id)
    );
    return;
  }
  try {
    await deleteDoc(doc(db, 'bookings', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `bookings/${id}`);
  }
}
