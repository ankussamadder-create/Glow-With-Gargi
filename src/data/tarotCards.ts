export interface TarotCard {
  id: number;
  numeral: string;
  name: string;
  theme: string;
  message: string;
  prompt: string;
  affirmation: string;
}

/**
 * 24 reflective tarot-inspired cards for the interactive Pick-a-Card tool.
 * Written as gentle prompts for mindfulness and self-reflection (never guaranteed predictions).
 */
export const TAROT_CARDS: TarotCard[] = [
  {
    id: 0,
    numeral: '0',
    name: 'The Fool',
    theme: 'Fresh Start',
    message:
      'A new chapter rarely arrives with a complete map. Give yourself permission to take one curious, unhurried step forward.',
    prompt: 'Where could a beginner mindset lighten the pressure you feel today?',
    affirmation: 'I welcome new beginnings with curiosity and trust.',
  },
  {
    id: 1,
    numeral: 'I',
    name: 'The Magician',
    theme: 'Focused Intention',
    message:
      'You already hold more tools, skills, and quiet resourcefulness than your doubt lets you see. Gather your attention onto one meaningful task.',
    prompt: 'Which simple resource within reach am I overlooking right now?',
    affirmation: 'I direct my energy toward what truly matters to me.',
  },
  {
    id: 2,
    numeral: 'II',
    name: 'The High Priestess',
    theme: 'Inner Stillness',
    message:
      'Not every answer needs to be chased immediately. Step back from outside noise and notice what your calmest inner voice suggests.',
    prompt: 'What becomes clearer when I spend five quiet minutes alone?',
    affirmation: 'My intuition grows clearer when I slow down and listen.',
  },
  {
    id: 3,
    numeral: 'III',
    name: 'The Empress',
    theme: 'Nurturing Growth',
    message:
      'Care and patience help ideas—and people—flourish. Tend to your energy the same way you would tend to something you deeply love.',
    prompt: 'What part of my life needs gentleness instead of urgency?',
    affirmation: 'I allow myself to grow at a healthy, natural pace.',
  },
  {
    id: 4,
    numeral: 'IV',
    name: 'The Emperor',
    theme: 'Grounded Structure',
    message:
      'Steady routines and clear boundaries protect your peace. A small piece of structure today can create more freedom tomorrow.',
    prompt: 'Which simple boundary or habit would support my calm this week?',
    affirmation: 'I build supportive structure with warmth and clarity.',
  },
  {
    id: 5,
    numeral: 'V',
    name: 'The Hierophant',
    theme: 'Trusted Wisdom',
    message:
      'Seek counsel from mentors, books, or practices that have genuinely stood the test of time—while keeping your own discernment intact.',
    prompt: 'Whose grounded advice has always helped me feel steadier?',
    affirmation: 'I honor wisdom while staying true to my own values.',
  },
  {
    id: 6,
    numeral: 'VI',
    name: 'The Lovers',
    theme: 'Aligned Choices',
    message:
      'Meaningful harmony begins when your daily choices match what you value most. Notice where honesty can deepen connection.',
    prompt: 'Does this choice reflect who I am becoming?',
    affirmation: 'I choose connections and paths rooted in mutual respect.',
  },
  {
    id: 7,
    numeral: 'VII',
    name: 'The Chariot',
    theme: 'Steady Momentum',
    message:
      'Progress comes from steering conflicting feelings in one shared direction. Move steadily forward without demanding perfection.',
    prompt: 'What single step today builds honest momentum?',
    affirmation: 'I move forward steadily with calm determination.',
  },
  {
    id: 8,
    numeral: 'VIII',
    name: 'Strength',
    theme: 'Gentle Courage',
    message:
      'Real strength is rarely loud. Meeting frustration or fear with patience and self-compassion softens even heavy moments.',
    prompt: 'How can I respond kindly to a challenging feeling today?',
    affirmation: 'Patience and compassion are my quiet strengths.',
  },
  {
    id: 9,
    numeral: 'IX',
    name: 'The Hermit',
    theme: 'Quiet Reflection',
    message:
      'Stepping back to reflect is productive work. Protect a little solitude so you can hear your own thoughts clearly again.',
    prompt: 'What question am I ready to sit with honestly right now?',
    affirmation: 'Rest and reflection restore my clarity.',
  },
  {
    id: 10,
    numeral: 'X',
    name: 'Wheel of Fortune',
    theme: 'Changing Seasons',
    message:
      'Life moves in cycles, and no single season lasts forever. Stay adaptable and notice small openings arriving inside change.',
    prompt: 'What am I learning from the way this season is shifting?',
    affirmation: 'I meet change with grace and openness.',
  },
  {
    id: 11,
    numeral: 'XI',
    name: 'Justice',
    theme: 'Honest Balance',
    message:
      'Clarity arrives when we look at facts gently and fairly—without harsh blame toward ourselves or anyone else.',
    prompt: 'Where would a fairer perspective bring immediate relief?',
    affirmation: 'I seek honesty, fairness, and balance in my choices.',
  },
  {
    id: 12,
    numeral: 'XII',
    name: 'The Hanged Man',
    theme: 'Fresh Perspective',
    message:
      'When effort feels stuck, pausing can reveal a simpler angle. Let go of forcing a timeline for just one afternoon.',
    prompt: 'What if I looked at this situation upside down for a moment?',
    affirmation: 'Pausing opens space for wiser understanding.',
  },
  {
    id: 13,
    numeral: 'XIII',
    name: 'Transformation',
    theme: 'Releasing the Old',
    message:
      'Outgrowing a habit, role, or worry makes room for something healthier. Honor what taught you, then gently set it down.',
    prompt: 'What small habit am I ready to release with gratitude?',
    affirmation: 'I let go gracefully to make room for renewal.',
  },
  {
    id: 14,
    numeral: 'XIV',
    name: 'Temperance',
    theme: 'Middle Ground',
    message:
      'Sustainable peace lives in moderation. Blend effort with rest, ambition with joy, and honesty with softness.',
    prompt: 'Where can I dial down the extremes and find a gentler rhythm?',
    affirmation: 'Balance brings ease to my mind, body, and schedule.',
  },
  {
    id: 15,
    numeral: 'XV',
    name: 'Shadow & Awareness',
    theme: 'Mindful Patterns',
    message:
      'Notice any loop of comparison, guilt, or late-night scrolling that drains your spirit. Awareness is always the first doorway out.',
    prompt: 'Which daily habit feels comforting at first yet leaves me tired?',
    affirmation: 'I choose habits that genuinely nourish my peace.',
  },
  {
    id: 16,
    numeral: 'XVI',
    name: 'The Tower',
    theme: 'Honest Clearing',
    message:
      'Sudden clarity can feel unsettling, yet rebuilding on truth creates stronger ground than holding onto fragile illusions.',
    prompt: 'What truth feels uncomfortable now but ultimately sets me free?',
    affirmation: 'Even unexpected shifts help me build on steadier ground.',
  },
  {
    id: 17,
    numeral: 'XVII',
    name: 'The Star',
    theme: 'Quiet Hope',
    message:
      'After intense seasons, trust returns slowly like morning light. Keep nurturing hope through small, comforting rituals.',
    prompt: 'What gives me a genuine sense of calm hope this week?',
    affirmation: 'I am healing, rebuilding, and open to brighter days.',
  },
  {
    id: 18,
    numeral: 'XVIII',
    name: 'The Moon',
    theme: 'Soft Uncertainty',
    message:
      'Not everything is meant to be fully lit right now. Avoid drawing final conclusions when emotions are running high at night.',
    prompt: 'What assumption can I leave undecided until morning?',
    affirmation: 'I stay grounded even when the path ahead is still unfolding.',
  },
  {
    id: 19,
    numeral: 'XIX',
    name: 'The Sun',
    theme: 'Warmth & Joy',
    message:
      'Celebrate what is already working. Share your warmth, step into daylight, and let simple happiness count today.',
    prompt: 'What ordinary moment brought a smile to my face recently?',
    affirmation: 'I allow joy and gratitude to fill this day.',
  },
  {
    id: 20,
    numeral: 'XX',
    name: 'Awakening',
    theme: 'Self-Renewal',
    message:
      'You are allowed to revise old stories about yourself. Listen to what truly calls your energy forward in this next chapter.',
    prompt: 'Which older label about myself no longer fits who I am today?',
    affirmation: 'I step into my growth with honesty and kindness.',
  },
  {
    id: 21,
    numeral: 'XXI',
    name: 'The World',
    theme: 'Quiet Completion',
    message:
      'Pause to acknowledge how far you have come. Every finished chapter—even imperfect ones—deserves gratitude before the next begins.',
    prompt: 'What effort from the past few months deserves my appreciation?',
    affirmation: 'I celebrate my progress and trust the cycle ahead.',
  },
  {
    id: 22,
    numeral: 'XXII',
    name: 'The Garden',
    theme: 'Daily Devotion',
    message:
      'Small daily kindnesses outlast grand occasional promises. Water the relationships, skills, and routines that help you feel whole.',
    prompt: 'What five-minute action today cares for my future self?',
    affirmation: 'Small, steady care creates lasting peace.',
  },
  {
    id: 23,
    numeral: 'XXIII',
    name: 'The Lantern',
    theme: 'Gentle Light',
    message:
      'You do not need to illuminate the whole road at once. Just enough light for tonight’s step is plenty.',
    prompt: 'What one reassuring thought can I carry into tomorrow?',
    affirmation: 'I have enough light for the step right in front of me.',
  },
];
