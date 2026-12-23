import React, { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { Download, LogOut, Plus, ShieldCheck, Trash2 } from 'lucide-react';
import {
  ADMIN_EMAIL,
  auth,
  isFirebaseConfigured,
  signInWithGoogle,
  signOutUser,
} from '../lib/firebase';
import {
  BookingRecord,
  BookingStatus,
  DATE_REGEX,
  DURATION_REGEX,
  MessageRecord,
  MessageStatus,
  SubscriberRecord,
  addVideoRecord,
  deleteBookingAdmin,
  deleteMessageAdmin,
  deleteSubscriberAdmin,
  deleteVideoRecord,
  extractYouTubeId,
  fetchBookingsAdmin,
  fetchMessagesAdmin,
  fetchSubscribersAdmin,
  isValidYouTubeId,
  updateBookingStatusAdmin,
  updateMessageStatusAdmin,
} from '../lib/storage';
import { VIDEO_CATEGORIES, VideoCategory, VideoItem, formatVideoDate } from '../data/videos';
import { usePageMeta } from '../lib/usePageMeta';

interface AdminPageProps {
  videos: VideoItem[];
  onRefreshVideos: () => Promise<void>;
}

function downloadSubscribersCsv(list: SubscriberRecord[]) {
  const rows = [['Email', 'Source', 'Subscribed Date']];
  list.forEach((s) => rows.push([s.email, s.source, s.createdAt.slice(0, 10)]));
  const csv = rows.map((r) => r.map((v) => `"${v.replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'glowwithgargi-subscribers.csv';
  a.click();
  URL.revokeObjectURL(url);
}

export function AdminPage({ videos, onRefreshVideos }: AdminPageProps) {
  usePageMeta({
    title: 'Admin – GlowWithGargi',
    description: 'Manage reading requests, newsletter subscribers, messages, and videos.',
  });

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState<'bookings' | 'subscribers' | 'messages' | 'videos'>(
    'bookings'
  );

  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [subscribers, setSubscribers] = useState<SubscriberRecord[]>([]);
  const [messages, setMessages] = useState<MessageRecord[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [notice, setNotice] = useState('');
  const [actionError, setActionError] = useState('');

  // Add Video form
  const [title, setTitle] = useState('');
  const [youtubeInput, setYoutubeInput] = useState('');
  const [duration, setDuration] = useState('15:00');
  const [category, setCategory] = useState<VideoCategory>('Tarot');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [submittingVideo, setSubmittingVideo] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const isAuthorizedAdmin =
    !isFirebaseConfigured ||
    Boolean(user && user.emailVerified && user.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase());

  const loadAdminData = useCallback(async () => {
    if (!isAuthorizedAdmin) return;
    setLoadingData(true);
    setActionError('');
    try {
      const [bks, subs, msgs] = await Promise.all([
        fetchBookingsAdmin(),
        fetchSubscribersAdmin(),
        fetchMessagesAdmin(),
      ]);
      setBookings(bks);
      setSubscribers(subs);
      setMessages(msgs);
    } catch (err) {
      setActionError('Could not load records. Verify your Google account has admin access.');
      console.error(err);
    } finally {
      setLoadingData(false);
    }
  }, [isAuthorizedAdmin]);

  useEffect(() => {
    if (authReady && isAuthorizedAdmin) {
      loadAdminData();
    }
  }, [authReady, isAuthorizedAdmin, loadAdminData]);

  const handleSignIn = async () => {
    setAuthError('');
    try {
      await signInWithGoogle();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Google sign-in failed.');
    }
  };

  const handleAddVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice('');
    setActionError('');

    const cleanId = extractYouTubeId(youtubeInput);
    if (title.trim().length < 2) {
      setActionError('Enter a video title (at least 2 characters).');
      return;
    }
    if (!isValidYouTubeId(cleanId)) {
      setActionError('Enter a valid YouTube URL or ID.');
      return;
    }
    if (!DURATION_REGEX.test(duration.trim())) {
      setActionError('Duration must look like 12:34.');
      return;
    }
    if (!DATE_REGEX.test(date.trim())) {
      setActionError('Date must use YYYY-MM-DD format.');
      return;
    }

    setSubmittingVideo(true);
    try {
      await addVideoRecord({
        title,
        youtubeId: cleanId,
        duration,
        category,
        date,
      });
      setTitle('');
      setYoutubeInput('');
      setDuration('15:00');
      setNotice('Video added.');
      await onRefreshVideos();
    } catch (err) {
      setActionError('Failed to add video.');
      console.error(err);
    } finally {
      setSubmittingVideo(false);
    }
  };

  const handleDeleteVideo = async (video: VideoItem) => {
    if (!video.isRemote && isFirebaseConfigured) {
      setActionError('Default videos live in src/data/videos.ts and can be removed there.');
      return;
    }
    try {
      await deleteVideoRecord(video);
      setNotice('Video removed.');
      await onRefreshVideos();
    } catch (err) {
      setActionError('Could not remove video.');
      console.error(err);
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-6">
        <p className="text-sm text-[#654E61]">Checking session…</p>
      </div>
    );
  }

  if (isFirebaseConfigured && !user) {
    return (
      <section className="max-w-md mx-auto px-4 py-20">
        <div className="rounded-[24px] bg-white p-8 text-center shadow-[0_14px_34px_-16px_rgba(90,26,78,0.18)]">
          <div className="w-12 h-12 rounded-full bg-[#E9D5E8]/70 text-[#5A1A4E] flex items-center justify-center mx-auto mb-4">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="font-display text-2xl font-bold text-[#5A1A4E]">Admin Sign In</h1>
          <p className="mt-2 text-sm text-[#654E61]">
            Sign in with your authorized Google account to manage bookings, subscribers, messages, and videos.
          </p>
          {authError && <p className="mt-3 text-xs text-[#8F1D2C]">{authError}</p>}
          <button
            type="button"
            onClick={handleSignIn}
            className="mt-6 w-full py-3 rounded-full bg-[#5A1A4E] hover:bg-[#43113A] text-white text-sm font-medium transition-colors cursor-pointer"
          >
            Sign in with Google
          </button>
        </div>
      </section>
    );
  }

  if (isFirebaseConfigured && !isAuthorizedAdmin) {
    return (
      <section className="max-w-md mx-auto px-4 py-20">
        <div className="rounded-[24px] bg-white p-8 text-center shadow-[0_14px_34px_-16px_rgba(90,26,78,0.18)]">
          <h1 className="font-display text-2xl font-bold text-[#5A1A4E]">Access Restricted</h1>
          <p className="mt-2 text-sm text-[#654E61]">
            <strong>{user?.email}</strong> does not have admin access.
          </p>
          <button
            type="button"
            onClick={() => signOutUser()}
            className="mt-6 px-6 py-2.5 rounded-full border border-[#5A1A4E]/40 text-[#5A1A4E] text-sm font-medium hover:bg-[#E9D5E8]/40 transition-colors cursor-pointer"
          >
            Sign Out
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#5A1A4E]">
            Business Dashboard
          </h1>
          <p className="text-sm text-[#654E61] mt-1">
            {user?.email ? `Signed in as ${user.email}` : 'Local storage mode'}
          </p>
        </div>
        {user && (
          <button
            type="button"
            onClick={() => signOutUser()}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#5A1A4E]/30 bg-white text-[#5A1A4E] text-sm font-medium hover:bg-[#E9D5E8]/40 transition-colors cursor-pointer self-start"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        {(
          [
            { key: 'bookings', label: `Bookings (${bookings.length})` },
            { key: 'subscribers', label: `Subscribers (${subscribers.length})` },
            { key: 'messages', label: `Messages (${messages.length})` },
            { key: 'videos', label: `Videos (${videos.length})` },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => {
              setActiveTab(tab.key);
              setNotice('');
              setActionError('');
            }}
            className={`px-5 py-2 rounded-full text-sm font-medium tabular-nums transition-colors cursor-pointer ${
              activeTab === tab.key
                ? 'bg-[#5A1A4E] text-white'
                : 'bg-white text-[#3F293B] border border-[#5A1A4E]/15 hover:bg-[#E9D5E8]/50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {notice && (
        <p role="status" className="mb-4 rounded-xl bg-[#E9F5EE] text-[#2C5C3F] px-4 py-2.5 text-sm">
          {notice}
        </p>
      )}
      {actionError && (
        <p role="alert" className="mb-4 rounded-xl bg-[#FBECEE] text-[#8F1D2C] px-4 py-2.5 text-sm">
          {actionError}
        </p>
      )}

      {/* BOOKINGS TAB */}
      {activeTab === 'bookings' && (
        <div className="space-y-4">
          {loadingData ? (
            <p className="p-8 rounded-[24px] bg-white text-sm text-[#654E61]">Loading bookings…</p>
          ) : bookings.length === 0 ? (
            <p className="p-8 rounded-[24px] bg-white text-sm text-[#654E61]">
              No booking requests yet. Requests submitted on /readings will appear here.
            </p>
          ) : (
            bookings.map((bk) => (
              <article
                key={bk.id}
                className="rounded-[22px] bg-white p-6 shadow-[0_10px_28px_-16px_rgba(90,26,78,0.14)]"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-[#2B1928] text-[15px]">
                      {bk.name} — {bk.serviceName}
                    </h3>
                    <p className="text-xs text-[#654E61] mt-1 tabular-nums">
                      {bk.email} · {bk.format} · {formatVideoDate(bk.preferredDate)} ({bk.preferredSlot})
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      aria-label={`Status for booking from ${bk.name}`}
                      value={bk.status}
                      onChange={async (e) => {
                        const status = e.target.value as BookingStatus;
                        await updateBookingStatusAdmin(bk.id, status);
                        setBookings((prev) =>
                          prev.map((item) => (item.id === bk.id ? { ...item, status } : item))
                        );
                      }}
                      className="rounded-full bg-[#FAF0EE] border border-[#5A1A4E]/15 px-3 py-1.5 text-xs font-medium text-[#5A1A4E]"
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="completed">Completed</option>
                      <option value="declined">Declined</option>
                    </select>
                    <button
                      type="button"
                      onClick={async () => {
                        await deleteBookingAdmin(bk.id);
                        setBookings((prev) => prev.filter((item) => item.id !== bk.id));
                      }}
                      aria-label={`Delete booking from ${bk.name}`}
                      className="p-2 rounded-full text-[#8F1D2C] hover:bg-[#FBECEE] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                {bk.notes && (
                  <p className="mt-3 text-sm text-[#3F293B] leading-relaxed whitespace-pre-wrap">
                    {bk.notes}
                  </p>
                )}
              </article>
            ))
          )}
        </div>
      )}

      {/* SUBSCRIBERS TAB */}
      {activeTab === 'subscribers' && (
        <div className="rounded-[24px] bg-white overflow-hidden shadow-[0_10px_28px_-16px_rgba(90,26,78,0.14)]">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#5A1A4E]/10 bg-[#FAF0EE]">
            <p className="text-sm font-medium text-[#5A1A4E]">Newsletter List</p>
            {subscribers.length > 0 && (
              <button
                type="button"
                onClick={() => downloadSubscribersCsv(subscribers)}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white border border-[#5A1A4E]/25 text-xs font-medium text-[#5A1A4E] hover:bg-[#E9D5E8]/45 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Export CSV
              </button>
            )}
          </div>
          {loadingData ? (
            <p className="p-8 text-sm text-[#654E61]">Loading subscribers…</p>
          ) : subscribers.length === 0 ? (
            <p className="p-8 text-sm text-[#654E61]">No newsletter subscribers yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#5A1A4E]/10 text-xs font-semibold text-[#654E61]">
                  <tr>
                    <th className="px-5 py-3">Email</th>
                    <th className="px-4 py-3">Subscribed</th>
                    <th className="px-5 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#5A1A4E]/8">
                  {subscribers.map((sub) => (
                    <tr key={sub.id} className="hover:bg-[#FFF6F3]/70">
                      <td className="px-5 py-3 font-medium text-[#2B1928]">{sub.email}</td>
                      <td className="px-4 py-3 text-[#654E61] tabular-nums">
                        {new Date(sub.createdAt).toLocaleDateString('en-US')}
                      </td>
                      <td className="px-5 py-3 text-right">
                        <button
                          type="button"
                          onClick={async () => {
                            await deleteSubscriberAdmin(sub.id);
                            setSubscribers((prev) => prev.filter((s) => s.id !== sub.id));
                          }}
                          aria-label={`Remove ${sub.email}`}
                          className="p-2 rounded-full text-[#8F1D2C] hover:bg-[#FBECEE] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* MESSAGES TAB */}
      {activeTab === 'messages' && (
        <div className="space-y-4">
          {loadingData ? (
            <p className="p-8 rounded-[24px] bg-white text-sm text-[#654E61]">Loading messages…</p>
          ) : messages.length === 0 ? (
            <p className="p-8 rounded-[24px] bg-white text-sm text-[#654E61]">No messages yet.</p>
          ) : (
            messages.map((msg) => (
              <article
                key={msg.id}
                className="rounded-[22px] bg-white p-6 shadow-[0_10px_28px_-16px_rgba(90,26,78,0.14)]"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-[#2B1928] text-[15px]">{msg.name}</h3>
                    <p className="text-xs text-[#654E61] mt-0.5">
                      {msg.email} · {msg.topic} · {new Date(msg.createdAt).toLocaleDateString('en-US')}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      aria-label={`Status for message from ${msg.name}`}
                      value={msg.status}
                      onChange={async (e) => {
                        const status = e.target.value as MessageStatus;
                        await updateMessageStatusAdmin(msg.id, status);
                        setMessages((prev) =>
                          prev.map((m) => (m.id === msg.id ? { ...m, status } : m))
                        );
                      }}
                      className="rounded-full bg-[#FAF0EE] border border-[#5A1A4E]/15 px-3 py-1.5 text-xs font-medium text-[#5A1A4E]"
                    >
                      <option value="new">New</option>
                      <option value="reviewed">Reviewed</option>
                      <option value="archived">Archived</option>
                    </select>
                    <button
                      type="button"
                      onClick={async () => {
                        await deleteMessageAdmin(msg.id);
                        setMessages((prev) => prev.filter((m) => m.id !== msg.id));
                      }}
                      aria-label={`Delete message from ${msg.name}`}
                      className="p-2 rounded-full text-[#8F1D2C] hover:bg-[#FBECEE] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="mt-3 text-sm text-[#3F293B] leading-relaxed whitespace-pre-wrap">
                  {msg.message}
                </p>
              </article>
            ))
          )}
        </div>
      )}

      {/* VIDEOS TAB */}
      {activeTab === 'videos' && (
        <div className="space-y-6">
          <form
            onSubmit={handleAddVideo}
            className="rounded-[24px] bg-white p-6 shadow-[0_10px_28px_-16px_rgba(90,26,78,0.14)] space-y-4"
          >
            <h2 className="font-display text-xl font-semibold text-[#5A1A4E] flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Add Video
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <label htmlFor="admin-vid-title" className="block text-xs font-medium text-[#654E61] mb-1">
                  Title
                </label>
                <input
                  id="admin-vid-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Weekly Tarot Guidance"
                  className="w-full rounded-xl bg-[#FFF6F3] border border-[#5A1A4E]/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#5A1A4E]/60"
                />
              </div>
              <div>
                <label htmlFor="admin-vid-yt" className="block text-xs font-medium text-[#654E61] mb-1">
                  YouTube ID or URL
                </label>
                <input
                  id="admin-vid-yt"
                  type="text"
                  required
                  value={youtubeInput}
                  onChange={(e) => setYoutubeInput(e.target.value)}
                  placeholder="YouTube URL or ID"
                  className="w-full rounded-xl bg-[#FFF6F3] border border-[#5A1A4E]/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#5A1A4E]/60"
                />
              </div>
              <div>
                <label htmlFor="admin-vid-cat" className="block text-xs font-medium text-[#654E61] mb-1">
                  Category
                </label>
                <select
                  id="admin-vid-cat"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as VideoCategory)}
                  className="w-full rounded-xl bg-[#FFF6F3] border border-[#5A1A4E]/15 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#5A1A4E]/60"
                >
                  {VIDEO_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="admin-vid-dur" className="block text-xs font-medium text-[#654E61] mb-1">
                  Duration (mm:ss)
                </label>
                <input
                  id="admin-vid-dur"
                  type="text"
                  required
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full rounded-xl bg-[#FFF6F3] border border-[#5A1A4E]/15 px-3.5 py-2.5 text-sm tabular-nums focus:outline-none focus:border-[#5A1A4E]/60"
                />
              </div>
              <div>
                <label htmlFor="admin-vid-date" className="block text-xs font-medium text-[#654E61] mb-1">
                  Publish Date
                </label>
                <input
                  id="admin-vid-date"
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl bg-[#FFF6F3] border border-[#5A1A4E]/15 px-3.5 py-2.5 text-sm tabular-nums focus:outline-none focus:border-[#5A1A4E]/60"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={submittingVideo}
              className="px-6 py-2.5 rounded-full bg-[#5A1A4E] hover:bg-[#43113A] disabled:opacity-65 text-white text-sm font-medium transition-colors cursor-pointer"
            >
              {submittingVideo ? 'Saving...' : 'Add Video'}
            </button>
          </form>

          <div className="rounded-[24px] bg-white overflow-hidden shadow-[0_10px_28px_-16px_rgba(90,26,78,0.14)]">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#5A1A4E]/10 bg-[#FAF0EE] text-xs font-semibold text-[#5A1A4E]">
                  <tr>
                    <th className="px-5 py-3">Title</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Duration</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-5 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#5A1A4E]/8">
                  {videos.map((v) => (
                    <tr key={v.id} className="hover:bg-[#FFF6F3]/70">
                      <td className="px-5 py-3 font-medium text-[#2B1928] max-w-xs truncate">
                        {v.title}
                      </td>
                      <td className="px-4 py-3 text-[#654E61]">{v.category}</td>
                      <td className="px-4 py-3 text-[#654E61] tabular-nums">{v.duration}</td>
                      <td className="px-4 py-3 text-[#654E61] tabular-nums whitespace-nowrap">
                        {formatVideoDate(v.date)}
                      </td>
                      <td className="px-5 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => handleDeleteVideo(v)}
                          aria-label={`Remove ${v.title}`}
                          className="p-2 rounded-full text-[#8F1D2C] hover:bg-[#FBECEE] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
