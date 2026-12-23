import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CalendarDays } from 'lucide-react';
import { CHANNEL_CONFIG } from '../data/videos';
import { usePageMeta } from '../lib/usePageMeta';
import { YouTubeIcon } from '../components/Icons';

export function AboutPage() {
  usePageMeta({
    title: 'About – GlowWithGargi',
    description:
      'Learn about Gargi’s approach to calm tarot readings, astrology insights, and personal sessions.',
  });

  return (
    <section className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <div className="rounded-[26px] overflow-hidden shadow-[0_18px_40px_-18px_rgba(90,26,78,0.28)] bg-[#F4E6EC]">
            <img
              src="/assets/images/about-portrait.png"
              alt="Gargi sitting beside a glowing moon lamp, golden candle, crystals, and blue-and-gold tarot cards"
              className="w-full aspect-[5/4] object-cover object-top"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <p className="font-script text-[38px] text-[#5A1A4E] leading-none mb-1">
            Hello, I&apos;m Gargi
          </p>
          <h1 className="font-display text-[36px] sm:text-[46px] font-bold text-[#5A1A4E] leading-[1.1] tracking-tight">
            About GlowWithGargi
          </h1>
          <div className="mt-5 space-y-4 text-[15px] text-[#3F293B] leading-[1.7] max-w-2xl">
            <p>
              GlowWithGargi is a calm corner for tarot reflections, astrology themes, and everyday encouragement. Rather than fear-based predictions or rushed advice, every video and private reading is designed to feel like an honest, grounding conversation.
            </p>
            <p>
              Whether you are navigating exams, career choices, relationships, or simply rebuilding daily peace, the goal is always the same: help you slow down, hear your own intuition clearly, and choose your next step with confidence and kindness.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              to="/readings#book"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#5A1A4E] hover:bg-[#43113A] text-white text-sm font-medium transition-colors"
            >
              <CalendarDays className="w-4 h-4" />
              Book a Reading
            </Link>
            <a
              href={CHANNEL_CONFIG.youtubeSubscribeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#5A1A4E]/40 text-[#5A1A4E] hover:bg-[#E9D5E8]/45 text-sm font-medium transition-colors"
            >
              <YouTubeIcon className="w-5 h-5" />
              Visit YouTube Channel
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
