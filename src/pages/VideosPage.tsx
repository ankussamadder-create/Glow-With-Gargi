import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { VIDEO_CATEGORIES, VideoCategory, VideoItem } from '../data/videos';
import { usePageMeta } from '../lib/usePageMeta';
import { VideoCard } from '../components/VideoCard';

interface VideosPageProps {
  videos: VideoItem[];
  onSelectVideo: (video: VideoItem) => void;
}

const PAGE_SIZE = 4;

export function VideosPage({ videos, onSelectVideo }: VideosPageProps) {
  usePageMeta({
    title: 'Videos – GlowWithGargi',
    description:
      'Browse tarot readings, astrology insights, mindset reflections, and wellness videos from GlowWithGargi.',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') as VideoCategory | null;
  const validInitial =
    initialCategory && VIDEO_CATEGORIES.includes(initialCategory) ? initialCategory : 'All';

  const [selectedCategory, setSelectedCategory] = useState<'All' | VideoCategory>(validInitial);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const handleCategoryChange = (cat: 'All' | VideoCategory) => {
    setSelectedCategory(cat);
    setVisibleCount(PAGE_SIZE);
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return videos;
    return videos.filter((v) => v.category === selectedCategory);
  }, [videos, selectedCategory]);

  const visibleVideos = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <div className="pb-16">
      <section className="bg-gradient-to-b from-[#FAF0EB] to-[#FFF6F3] pt-12 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1260px] mx-auto text-center">
          <p className="font-script text-[34px] sm:text-[40px] text-[#5A1A4E] leading-none mb-1">
            Watch &amp; Reflect
          </p>
          <h1 className="font-display text-[36px] sm:text-[46px] font-bold text-[#5A1A4E] tracking-tight">
            Videos
          </h1>

          <div
            role="group"
            aria-label="Filter videos by category"
            className="mt-7 flex flex-wrap items-center justify-center gap-2"
          >
            {(['All', ...VIDEO_CATEGORIES] as const).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#5A1A4E] text-white shadow-[0_6px_16px_-8px_rgba(90,26,78,0.5)]'
                      : 'bg-white text-[#3F293B] border border-[#5A1A4E]/15 hover:bg-[#E9D5E8]/50'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8"
        >
          {visibleVideos.map((video) => (
            <VideoCard key={video.id} video={video} onSelect={onSelectVideo} showMeta />
          ))}
        </motion.div>

        {hasMore && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              className="px-7 py-3 rounded-full border border-[#5A1A4E] text-[#5A1A4E] hover:bg-[#5A1A4E] hover:text-white text-sm font-medium transition-colors cursor-pointer"
            >
              Load More Videos
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
