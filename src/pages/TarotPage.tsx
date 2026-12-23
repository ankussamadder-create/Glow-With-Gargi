import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, RotateCcw, Shuffle } from 'lucide-react';
import { TAROT_CARDS, TarotCard } from '../data/tarotCards';
import { VideoItem } from '../data/videos';
import { usePageMeta } from '../lib/usePageMeta';
import { LotusLogo, SparkleAccent } from '../components/Icons';
import { VideoCard } from '../components/VideoCard';

interface TarotPageProps {
  videos: VideoItem[];
  onSelectVideo: (video: VideoItem) => void;
}

function drawThreeCards(excludeIds: number[] = []): TarotCard[] {
  const pool =
    excludeIds.length < TAROT_CARDS.length - 3
      ? TAROT_CARDS.filter((c) => !excludeIds.includes(c.id))
      : [...TAROT_CARDS];
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 3);
}

export function TarotPage({ videos, onSelectVideo }: TarotPageProps) {
  usePageMeta({
    title: 'Pick a Card – GlowWithGargi',
    description:
      'Draw a free reflective tarot card and explore recent tarot readings from GlowWithGargi.',
  });

  const [spread, setSpread] = useState<TarotCard[]>(() => drawThreeCards());
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const tarotVideos = useMemo(
    () => videos.filter((v) => v.category === 'Tarot' || v.category === 'Astrology'),
    [videos]
  );

  const selectedCard = selectedIndex !== null ? spread[selectedIndex] : null;

  const handleShuffle = () => {
    const prevIds = spread.map((c) => c.id);
    setSelectedIndex(null);
    setTimeout(() => {
      setSpread(drawThreeCards(prevIds));
    }, 180);
  };

  return (
    <div className="pb-16">
      <section className="bg-gradient-to-b from-[#FAF0EB] to-[#FFF6F3] pt-12 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-script text-[36px] sm:text-[42px] text-[#5A1A4E] leading-none mb-1">
            Pause &amp; Reflect
          </p>
          <h1 className="font-display text-[36px] sm:text-[48px] font-bold text-[#5A1A4E] tracking-tight">
            Pick a Card
          </h1>
          <p className="mt-3 text-sm sm:text-[15.5px] text-[#654E61] leading-relaxed">
            Take a slow breath, hold one question in mind, and tap a card to reveal a gentle reflection.
          </p>
        </div>
      </section>

      <section className="max-w-[1060px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="rounded-[26px] bg-gradient-to-b from-[#F4E6F0]/80 to-[#FAF0EE] p-6 sm:p-10 shadow-[0_14px_34px_-16px_rgba(90,26,78,0.16)]">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-[780px] mx-auto">
            {spread.map((card, idx) => {
              const isFlipped = selectedIndex === idx;
              const isDimmed = selectedIndex !== null && !isFlipped;

              return (
                <div
                  key={`${card.id}-${idx}`}
                  className={`tarot-perspective transition-opacity duration-300 ${
                    isDimmed ? 'opacity-60 hover:opacity-90' : 'opacity-100'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(isFlipped ? null : idx)}
                    aria-label={
                      isFlipped
                        ? `Card ${idx + 1}: ${card.name}. Tap to turn back over.`
                        : `Pick card ${idx + 1}`
                    }
                    className="relative w-full aspect-[2/3] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A1A4E] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F4E6F0] rounded-[20px] group"
                  >
                    <div
                      className={`tarot-card-inner relative w-full h-full ${
                        isFlipped ? 'is-flipped' : ''
                      }`}
                    >
                      <div className="tarot-face absolute inset-0 rounded-[20px] bg-gradient-to-br from-[#5A1A4E] via-[#4A1440] to-[#3A0E32] p-3 shadow-[0_14px_30px_-10px_rgba(90,26,78,0.45)] transition-transform duration-200 group-hover:-translate-y-1.5 flex items-center justify-center">
                        <div className="w-full h-full rounded-[14px] border border-[#D9A441]/55 flex flex-col items-center justify-center gap-3 px-4 text-[#F3D8A0]">
                          <SparkleAccent className="w-5 h-5 text-[#D9A441]" />
                          <LotusLogo className="w-12 h-8 text-[#E9C988]" />
                          <span className="font-display text-sm tracking-wide">
                            Card {idx + 1}
                          </span>
                          <span className="text-[11px] text-[#E9D5E8]/85">Tap to reveal</span>
                        </div>
                      </div>

                      <div className="tarot-face tarot-face-back absolute inset-0 rounded-[20px] bg-[#FFFDFB] border border-[#D9A441]/45 p-3 shadow-[0_14px_30px_-10px_rgba(90,26,78,0.3)] flex flex-col items-center justify-between text-center">
                        <div className="w-full h-full rounded-[14px] border border-[#5A1A4E]/15 p-4 flex flex-col items-center justify-between">
                          <span className="text-xs font-medium text-[#D9A441] tracking-widest">
                            {card.numeral}
                          </span>
                          <div className="flex flex-col items-center gap-2">
                            <LotusLogo className="w-10 h-6 text-[#5A1A4E]/80" />
                            <h2 className="font-display text-lg font-semibold text-[#5A1A4E] leading-tight">
                              {card.name}
                            </h2>
                            <p className="text-[11px] font-medium text-[#654E61]">
                              {card.theme}
                            </p>
                          </div>
                          <span className="text-[11px] text-[#5A1A4E]/70">Read below</span>
                        </div>
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          {selectedCard && (
            <motion.div
              key={selectedCard.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 max-w-2xl mx-auto rounded-[22px] bg-white p-6 sm:p-8 shadow-[0_10px_28px_-14px_rgba(90,26,78,0.16)] text-center"
            >
              <p className="text-xs text-[#654E61] mb-1">
                Arcana {selectedCard.numeral} · {selectedCard.theme}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#5A1A4E]">
                {selectedCard.name}
              </h3>
              <p className="mt-4 text-[15px] text-[#2B1928] leading-relaxed">
                {selectedCard.message}
              </p>
              <div className="mt-6 pt-5 border-t border-[#5A1A4E]/10 space-y-3">
                <p className="text-sm text-[#654E61]">
                  <span className="font-semibold text-[#5A1A4E]">Reflection prompt:</span>{' '}
                  {selectedCard.prompt}
                </p>
                <p className="font-display italic text-[17px] text-[#5A1A4E]">
                  “{selectedCard.affirmation}”
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#5A1A4E]/10">
                <Link
                  to="/readings#book"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#5A1A4E] hover:bg-[#43113A] text-white text-sm font-medium transition-colors"
                >
                  <span>Want deeper clarity? Book a Personal Reading</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#5A1A4E] hover:bg-[#43113A] text-white text-sm font-medium transition-colors cursor-pointer"
            >
              <Shuffle className="w-4 h-4" />
              Shuffle &amp; Draw New Cards
            </button>
            {selectedIndex !== null && (
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#5A1A4E]/35 bg-white text-[#5A1A4E] hover:bg-[#E9D5E8]/40 text-sm font-medium transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Reset Choice
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="flex items-center justify-center gap-4 max-w-[640px] mx-auto mb-8">
          <span className="h-[1px] flex-1 heading-rule-left" aria-hidden="true" />
          <h2 className="font-display text-[28px] sm:text-[34px] font-bold text-[#5A1A4E] whitespace-nowrap">
            Recent Readings
          </h2>
          <span className="h-[1px] flex-1 heading-rule-right" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tarotVideos.slice(0, 4).map((video) => (
            <VideoCard key={video.id} video={video} onSelect={onSelectVideo} showMeta />
          ))}
        </div>
      </section>
    </div>
  );
}
