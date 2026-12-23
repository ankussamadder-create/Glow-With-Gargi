import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarDays, ChevronRight, Clock, Compass, Heart, Play } from 'lucide-react';
import { CHANNEL_CONFIG, VideoItem } from '../data/videos';
import { READING_SERVICES } from '../data/services';
import { usePageMeta } from '../lib/usePageMeta';
import {
  BotanicalBranch,
  HeartFlourish,
  LotusLogo,
  SparkleAccent,
  YouTubeIcon,
} from '../components/Icons';
import { VideoCard } from '../components/VideoCard';
import { NewsletterBand } from '../components/NewsletterBand';

interface HomePageProps {
  videos: VideoItem[];
  onSelectVideo: (video: VideoItem) => void;
}

const FEATURES = [
  {
    icon: LotusLogo,
    title: 'Personal Tarot',
    subtitle: '1-on-1 Sessions',
    to: '/readings',
    isLotus: true,
  },
  {
    icon: Compass,
    title: 'Astrology &',
    subtitle: 'Life Guidance',
    to: '/videos?category=Astrology',
    isLotus: false,
  },
  {
    icon: Heart,
    title: 'Free Daily',
    subtitle: 'Pick a Card',
    to: '/tarot',
    isLotus: false,
  },
  {
    icon: CalendarDays,
    title: 'Request a',
    subtitle: 'Private Reading',
    to: '/readings#book',
    isLotus: false,
  },
];

export function HomePage({ videos, onSelectVideo }: HomePageProps) {
  usePageMeta({
    title: 'GlowWithGargi – Tarot, Astrology & Private Readings',
    description:
      'Watch mindful tarot and astrology readings on YouTube, try a free Pick-a-Card draw, or book a private reading with GlowWithGargi.',
  });

  const latestVideos = videos.slice(0, 4);

  return (
    <div className="relative overflow-x-clip">
      {/* 1. Hero Section */}
      <section className="relative bg-gradient-to-r from-[#FAF0EB] via-[#FCEEE8] to-[#F4E7E1] overflow-hidden">
        <BotanicalBranch className="pointer-events-none select-none hidden sm:block absolute -left-6 top-2 w-28 lg:w-36 text-[#8C5B85] opacity-65" />

        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute right-0 -bottom-6 w-[38%] h-14 bg-gradient-to-l from-[#8A3B7E]/80 to-[#A35B97]/35 rounded-tl-[80px] -rotate-2"
        />

        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:pl-14 lg:pr-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center lg:items-stretch min-h-[420px] lg:min-h-[455px]">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 relative z-10 flex flex-col items-center text-center justify-center py-10 sm:py-12 lg:py-12 lg:pr-4"
            >
              <div className="flex items-center justify-center gap-1 -mb-1 sm:-mb-2">
                <span className="font-script text-[40px] sm:text-[48px] text-[#5A1A4E] leading-none">
                  Welcome to
                </span>
                <HeartFlourish className="w-24 sm:w-32 h-8 text-[#C99B58] -mt-2 hidden sm:block" />
              </div>

              <div className="relative inline-flex items-start justify-center">
                <h1 className="font-display text-[44px] sm:text-[56px] xl:text-[62px] font-bold text-[#5A1A4E] leading-[1.06] tracking-[-0.015em]">
                  GlowWithGargi
                </h1>
                <div
                  className="hidden sm:flex flex-col items-end gap-0.5 ml-2 mt-2 text-[#D9A441]"
                  aria-hidden="true"
                >
                  <SparkleAccent className="w-5 h-5" />
                  <SparkleAccent className="w-3.5 h-3.5 -mr-1.5" />
                </div>
              </div>

              <div className="mt-3 flex items-center justify-center gap-3 w-full max-w-[420px]">
                <span className="h-[1px] flex-1 gold-rule-left" aria-hidden="true" />
                <p className="font-body text-[14.5px] sm:text-[16px] font-medium text-[#3D2239] whitespace-nowrap">
                  {CHANNEL_CONFIG.tagline}
                </p>
                <span className="h-[1px] flex-1 gold-rule-right" aria-hidden="true" />
              </div>

              <p className="mt-4 text-[14.5px] sm:text-[15.5px] text-[#3E273B] leading-[1.6] max-w-[390px]">
                Explore the wisdom of Tarot, astrology and positive living to create a more mindful, balanced and beautiful life.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  to="/readings#book"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#5A1A4E] hover:bg-[#43113A] text-white text-[14px] font-medium shadow-[0_10px_22px_-10px_rgba(90,26,78,0.55)] transition-all hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <CalendarDays className="w-4 h-4" />
                  <span>Book a Reading</span>
                  <ChevronRight className="w-4 h-4 opacity-80 -ml-1" />
                </Link>

                <a
                  href={CHANNEL_CONFIG.youtubeSubscribeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/70 hover:bg-white border border-[#5A1A4E]/40 text-[#2B1928] hover:text-[#5A1A4E] text-[14px] font-medium transition-colors whitespace-nowrap"
                >
                  <YouTubeIcon className="w-5 h-5 text-[#5A1A4E]" />
                  <span>Subscribe on YouTube</span>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 relative flex items-end justify-end overflow-hidden"
            >
              <img
                src="/assets/images/hero-portrait.png"
                alt="Gargi from GlowWithGargi sitting at a serene desk with tarot cards, a glowing moon lamp, candle, crystals, and neon Mind Soul Life text"
                className="w-full h-[300px] sm:h-[380px] lg:h-[455px] object-cover object-top hero-portrait-fade"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Feature Strip */}
      <section
        aria-label="Core offerings"
        className="relative z-20 -mt-5 sm:-mt-8 max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-[26px] lg:rounded-full bg-[#FFF9F7]/95 backdrop-blur-sm shadow-[0_12px_34px_-14px_rgba(90,26,78,0.18)] border border-[#5A1A4E]/6 px-4 sm:px-8 py-4 sm:py-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x lg:divide-[#5A1A4E]/15">
            {FEATURES.map((item) => {
              const IconComp = item.icon;
              return (
                <Link
                  key={item.title}
                  to={item.to}
                  className="group flex items-center justify-start sm:justify-center gap-3.5 px-4 py-1.5 rounded-2xl hover:bg-[#E9D5E8]/30 transition-colors"
                >
                  {item.isLotus ? (
                    <LotusLogo className="w-10 h-7 text-[#5A1A4E] shrink-0 transition-transform group-hover:scale-105" />
                  ) : (
                    <IconComp
                      className="w-7 h-7 text-[#5A1A4E] shrink-0 transition-transform group-hover:scale-105"
                      strokeWidth={1.6}
                    />
                  )}
                  <div className="text-[13.5px] leading-snug text-[#2B1928]">
                    <p className="font-medium group-hover:text-[#5A1A4E] transition-colors">
                      {item.title}
                    </p>
                    <p className="text-[#4D3649]">{item.subtitle}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* 3. Latest Videos */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-14 pb-6"
      >
        <div className="relative flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <div className="flex items-center justify-center gap-4 w-full max-w-[640px]">
            <span className="h-[1px] flex-1 heading-rule-left" aria-hidden="true" />
            <h2 className="font-display text-[32px] sm:text-[38px] font-bold text-[#5A1A4E] tracking-tight whitespace-nowrap">
              Latest Videos
            </h2>
            <span className="h-[1px] flex-1 heading-rule-right" aria-hidden="true" />
          </div>

          <Link
            to="/videos"
            className="sm:absolute sm:right-0 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#5A1A4E]/35 bg-white/70 hover:bg-[#5A1A4E] text-[#2B1928] hover:text-white text-[12.5px] font-medium transition-colors whitespace-nowrap"
          >
            <span>View All Videos</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {latestVideos.map((video) => (
            <VideoCard key={video.id} video={video} onSelect={onSelectVideo} />
          ))}
        </div>
      </motion.section>

      {/* 4. Private Readings Preview — direct business conversion */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-4"
      >
        <div className="relative flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <div className="flex items-center justify-center gap-4 w-full max-w-[640px]">
            <span className="h-[1px] flex-1 heading-rule-left" aria-hidden="true" />
            <h2 className="font-display text-[32px] sm:text-[38px] font-bold text-[#5A1A4E] tracking-tight whitespace-nowrap">
              Private Readings
            </h2>
            <span className="h-[1px] flex-1 heading-rule-right" aria-hidden="true" />
          </div>

          <Link
            to="/tarot"
            className="sm:absolute sm:right-0 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#5A1A4E]/35 bg-white/70 hover:bg-[#5A1A4E] text-[#2B1928] hover:text-white text-[12.5px] font-medium transition-colors whitespace-nowrap"
          >
            <Play className="w-3 h-3 fill-current" />
            <span>Try Pick a Card</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {READING_SERVICES.map((service) => (
            <div
              key={service.id}
              className="flex flex-col rounded-[22px] bg-white p-6 shadow-[0_8px_24px_-14px_rgba(90,26,78,0.16)]"
            >
              <div className="flex items-center justify-between text-xs text-[#654E61] mb-2">
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#5A1A4E]" />
                  {service.duration}
                </span>
                <span className="font-medium text-[#5A1A4E]">{service.priceLabel}</span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#5A1A4E] leading-snug">
                {service.name}
              </h3>
              <p className="mt-2 text-sm text-[#654E61] leading-relaxed flex-1">
                {service.summary}
              </p>
              <Link
                to={`/readings?service=${service.id}#book`}
                className="mt-5 inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full border border-[#5A1A4E]/35 text-[#5A1A4E] hover:bg-[#5A1A4E] hover:text-white text-sm font-medium transition-colors"
              >
                <span>Request Session</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </motion.section>

      {/* 5. Single Stay Connected Newsletter Band */}
      <NewsletterBand source="home-newsletter" />
    </div>
  );
}
