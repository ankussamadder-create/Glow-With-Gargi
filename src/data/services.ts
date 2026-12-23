export interface ReadingService {
  id: 'tarot-reading' | 'deep-life-spread' | 'student-clarity';
  name: string;
  duration: string;
  priceLabel: string; // PLACEHOLDER — update with your real pricing
  summary: string;
  includes: string[];
  formats: Array<'Video Call' | 'Voice Note' | 'Written PDF'>;
}

/**
 * Edit your personal session offerings and pricing here.
 * Replace placeholder prices with your real rates before publishing.
 */
export const READING_SERVICES: ReadingService[] = [
  {
    id: 'tarot-reading',
    name: 'Personal Tarot Reading',
    duration: '30 min',
    priceLabel: 'Price placeholder',
    summary:
      'A focused reading for one key question or area of life—such as relationships, personal peace, or an upcoming decision.',
    includes: [
      '3-to-5 card tailored spread',
      'Calm, practical reflection notes',
      'Follow-up journaling prompt',
    ],
    formats: ['Video Call', 'Voice Note', 'Written PDF'],
  },
  {
    id: 'deep-life-spread',
    name: 'Deep Life & Alignment Spread',
    duration: '60 min',
    priceLabel: 'Price placeholder',
    summary:
      'An unhurried look across career, relationships, and emotional renewal combining tarot themes with optional birth-chart insights.',
    includes: [
      'Comprehensive seasonal spread',
      'Optional astrology timing notes',
      'Actionable mindset & self-care takeaways',
    ],
    formats: ['Video Call', 'Voice Note'],
  },
  {
    id: 'student-clarity',
    name: 'Student & Career Clarity Session',
    duration: '30 min',
    priceLabel: 'Price placeholder',
    summary:
      'Supportive guidance for students and early professionals navigating exams, results, job choices, or study burnout.',
    includes: [
      'Focused career & path card pull',
      'Stress-relief & routine suggestions',
      'Clear next-step focus points',
    ],
    formats: ['Video Call', 'Written PDF'],
  },
];

export const TIME_SLOTS = ['Morning', 'Afternoon', 'Evening'] as const;
export type TimeSlot = (typeof TIME_SLOTS)[number];
export type ReadingFormat = 'Video Call' | 'Voice Note' | 'Written PDF';
