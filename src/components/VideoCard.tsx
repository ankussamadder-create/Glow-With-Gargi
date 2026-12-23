import React, { useState } from 'react';
import { Play } from 'lucide-react';
import {
  VideoItem,
  formatVideoDate,
  getVideoThumbnail,
  getYouTubeFallbackThumb,
} from '../data/videos';

interface VideoCardProps {
  video: VideoItem;
  onSelect: (video: VideoItem) => void;
  showMeta?: boolean;
}

export function VideoCard({ video, onSelect, showMeta = false }: VideoCardProps) {
  const [imgSrc, setImgSrc] = useState<string>(getVideoThumbnail(video));
  const [failedAll, setFailedAll] = useState(false);

  const handleImgError = () => {
    const ytFallback = getYouTubeFallbackThumb(video.youtubeId);
    if (imgSrc !== ytFallback) {
      setImgSrc(ytFallback);
    } else {
      setFailedAll(true);
    }
  };

  return (
    <button
      type="button"
      onClick={() => onSelect(video)}
      className="group text-left w-full flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5A1A4E] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FFF6F3] rounded-[18px] cursor-pointer"
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[16px] bg-[#E9D5E8]/55 shadow-[0_8px_22px_-12px_rgba(90,26,78,0.22)]">
        {!failedAll ? (
          <img
            src={imgSrc}
            alt={`${video.title} video thumbnail`}
            referrerPolicy="no-referrer"
            onError={handleImgError}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#5A1A4E] to-[#7A2D6B] text-[#FFF6F3] p-4 text-center">
            <Play className="w-7 h-7 fill-current mb-1.5 opacity-90" />
            <span className="text-xs font-medium line-clamp-2">{video.title}</span>
          </div>
        )}

        {/* Subtle play overlay on hover */}
        <div className="absolute inset-0 bg-[#2B1928]/0 group-hover:bg-[#2B1928]/20 transition-colors flex items-center justify-center">
          <span className="w-12 h-12 rounded-full bg-[#5A1A4E]/90 text-white flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 shadow-lg">
            <Play className="w-5 h-5 fill-white ml-0.5" />
          </span>
        </div>

        {/* Duration badge — opaque enough to cleanly cover any baked-in corner stamp */}
        <span className="absolute bottom-2 right-2 px-2.5 py-0.5 rounded-full bg-[#241320]/95 text-white text-[11px] font-medium tabular-nums tracking-wide">
          {video.duration}
        </span>
      </div>

      <div className="mt-3 flex items-start gap-2 pr-1">
        <Play
          className="w-3.5 h-3.5 fill-[#2B1928] text-[#2B1928] shrink-0 mt-[5px] transition-colors group-hover:fill-[#5A1A4E] group-hover:text-[#5A1A4E]"
          aria-hidden="true"
        />
        <div className="min-w-0">
          <h3 className="font-body text-[14.5px] font-medium text-[#2B1928] group-hover:text-[#5A1A4E] leading-snug transition-colors line-clamp-2">
            {video.title}
          </h3>
          {showMeta && (
            <p className="mt-1 text-xs text-[#654E61]">
              {video.category} · {formatVideoDate(video.date)}
            </p>
          )}
        </div>
      </div>
    </button>
  );
}
