export type VideoCategory = 'Tarot' | 'Astrology' | 'Mindset' | 'Wellness';

export interface VideoItem {
  id: string;
  title: string;
  youtubeId: string;
  duration: string;
  category: VideoCategory;
  date: string; // ISO format YYYY-MM-DD
  description?: string;
  /** Optional local or custom thumbnail override. When omitted, uses real YouTube thumbnail. */
  thumbnailUrl?: string;
  featured?: boolean;
  /** True for videos managed in Firestore /admin */
  isRemote?: boolean;
}

/**
 * Easy-to-edit channel configuration.
 * Replace placeholder URLs with your real GlowWithGargi links before publishing.
 */
export const CHANNEL_CONFIG = {
  brandName: 'GlowWithGargi',
  tagline: 'Guidance • Healing • Alignment',
  // PLACEHOLDER: replace with your real YouTube channel URL
  youtubeUrl: 'https://www.youtube.com/@GlowWithGargi_PLACEHOLDER',
  youtubeSubscribeUrl: 'https://www.youtube.com/@GlowWithGargi_PLACEHOLDER?sub_confirmation=1',
  // PLACEHOLDER: replace with your real social links
  instagramUrl: 'https://www.instagram.com/GlowWithGargi_PLACEHOLDER',
  pinterestUrl: 'https://www.pinterest.com/GlowWithGargi_PLACEHOLDER',
  // PLACEHOLDER: replace with your public creator contact email
  contactEmail: 'hello@glowwithgargi-example.com',
  locationNote: 'Filmed from home studio · Online worldwide',
};

/**
 * Single easy-to-edit video catalog file.
 * To add or update a video, edit this array (or use the protected /admin page).
 * Replace placeholder `youtubeId` values with your actual 11-character YouTube video IDs
 * so live YouTube embeds and `i.ytimg.com` thumbnails load your exact uploads.
 */
export const INITIAL_VIDEOS: VideoItem[] = [
  {
    id: 'vid-jan-2027',
    title: 'January 2027: Your First Month of the New Year',
    youtubeId: 'aqz-KE-bpKQ', // PLACEHOLDER YouTube ID — replace with real upload ID
    duration: '29:00',
    category: 'Tarot',
    date: '2026-12-20',
    description:
      'A calm month-ahead tarot reflection exploring themes of focus, grounded choices, and setting gentle intentions for January 2027.',
    thumbnailUrl: '/assets/images/thumb-jan-2027.png',
    featured: true,
  },
  {
    id: 'vid-student-special',
    title: 'Student Special: Exams, Results, Jobs & Career Guidance',
    youtubeId: 'ScMzIvxBSi4', // PLACEHOLDER YouTube ID — replace with real upload ID
    duration: '44:46',
    category: 'Tarot',
    date: '2026-12-14',
    description:
      'Encouraging tarot and mindset guidance for students navigating exams, upcoming results, internships, and early career decisions.',
    thumbnailUrl: '/assets/images/thumb-student.png',
    featured: true,
  },
  {
    id: 'vid-something-beautiful',
    title: 'Something Beautiful',
    youtubeId: 'M7lc1UVf-VE', // PLACEHOLDER YouTube ID — replace with real upload ID
    duration: '32:53',
    category: 'Mindset',
    date: '2026-12-08',
    description:
      'A comforting conversation and timeless card pull focused on patience, emotional renewal, and noticing quiet blessings in daily life.',
    thumbnailUrl: '/assets/images/thumb-something-beautiful.png',
    featured: true,
  },
  {
    id: 'vid-new-beginnings',
    title: 'New Beginnings Ahead! | Timeless Tarot Reading',
    youtubeId: 'ysz5S6PUM-U', // PLACEHOLDER YouTube ID — replace with real upload ID
    duration: '23:45',
    category: 'Astrology',
    date: '2026-12-01',
    description:
      'Timeless tarot and astrology reflections on closing old chapters with gratitude and welcoming fresh energy with clarity.',
    thumbnailUrl: '/assets/images/thumb-new-beginnings.png',
    featured: true,
  },
  {
    id: 'vid-moon-rituals',
    title: 'New Moon Journaling & Intention Setting Practice',
    youtubeId: 'jNQXAC9IVRw', // PLACEHOLDER YouTube ID — replace with real upload ID
    duration: '18:12',
    category: 'Astrology',
    date: '2026-11-24',
    description:
      'Simple journaling prompts paired with lunar cycles to help you pause, reflect, and clear mental clutter each month.',
    thumbnailUrl: '/assets/images/thumb-new-beginnings.png',
    featured: false,
  },
  {
    id: 'vid-morning-calm',
    title: 'Gentle Morning Habits for Calm Energy & Focus',
    youtubeId: 'tgbNymZ7vqY', // PLACEHOLDER YouTube ID — replace with real upload ID
    duration: '14:38',
    category: 'Wellness',
    date: '2026-11-16',
    description:
      'Easy, realistic morning anchors—hydration, light stretching, and five quiet minutes—before reaching for your phone.',
    thumbnailUrl: '/assets/images/thumb-something-beautiful.png',
    featured: false,
  },
  {
    id: 'vid-career-clarity',
    title: 'Choosing Your Next Career Step Without Overthinking',
    youtubeId: 'dQw4w9WgXcQ', // PLACEHOLDER YouTube ID — replace with real upload ID
    duration: '26:15',
    category: 'Mindset',
    date: '2026-11-09',
    description:
      'Practical reflection questions and a soothing card spread to untangle decision fatigue around studies and career paths.',
    thumbnailUrl: '/assets/images/thumb-student.png',
    featured: false,
  },
  {
    id: 'vid-self-compassion',
    title: 'Evening Self-Care Reset for Heavy Days',
    youtubeId: 'kJQP7kiw5Fk', // PLACEHOLDER YouTube ID — replace with real upload ID
    duration: '19:40',
    category: 'Wellness',
    date: '2026-11-02',
    description:
      'Unwind after demanding weeks with tea, slow breathing, and grounded affirmations designed for real everyday life.',
    thumbnailUrl: '/assets/images/thumb-jan-2027.png',
    featured: false,
  },
];

export function getVideoThumbnail(video: VideoItem): string {
  if (video.thumbnailUrl) return video.thumbnailUrl;
  return `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`;
}

export function getYouTubeFallbackThumb(youtubeId: string): string {
  return `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
}

export function formatVideoDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export const VIDEO_CATEGORIES: VideoCategory[] = ['Tarot', 'Astrology', 'Mindset', 'Wellness'];
