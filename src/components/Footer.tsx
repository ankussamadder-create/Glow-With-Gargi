import React from 'react';
import { Link } from 'react-router-dom';
import { CHANNEL_CONFIG } from '../data/videos';
import { InstagramIcon, LotusLogo, YouTubeIcon } from './Icons';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#5A1A4E]/10 bg-[#FAF0EE]">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-[#5A1A4E] hover:opacity-90 transition-opacity"
            >
              <LotusLogo className="w-9 h-6 text-[#5A1A4E]" />
              <span className="font-display text-2xl font-semibold tracking-tight">
                GlowWithGargi
              </span>
            </Link>
            <p className="mt-3 text-sm text-[#654E61] max-w-xs leading-relaxed">
              Personal tarot readings, astrology insights, and mindful reflections for clarity and calm.
            </p>
          </div>

          <div>
            <h3 className="font-body text-sm font-semibold text-[#5A1A4E] mb-3">
              Explore
            </h3>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-[#654E61]">
              <li><Link to="/" className="hover:text-[#5A1A4E] transition-colors">Home</Link></li>
              <li><Link to="/readings" className="hover:text-[#5A1A4E] transition-colors">Readings</Link></li>
              <li><Link to="/videos" className="hover:text-[#5A1A4E] transition-colors">Videos</Link></li>
              <li><Link to="/tarot" className="hover:text-[#5A1A4E] transition-colors">Pick a Card</Link></li>
              <li><Link to="/about" className="hover:text-[#5A1A4E] transition-colors">About</Link></li>
              <li><Link to="/contact" className="hover:text-[#5A1A4E] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="md:justify-self-end">
            <h3 className="font-body text-sm font-semibold text-[#5A1A4E] mb-3">
              Follow
            </h3>
            <div className="flex items-center gap-3 text-[#5A1A4E]">
              <a
                href={CHANNEL_CONFIG.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube channel (placeholder link)"
                className="w-10 h-10 rounded-full bg-white hover:bg-[#E9D5E8] flex items-center justify-center shadow-sm transition-colors"
              >
                <YouTubeIcon className="w-5 h-5" />
              </a>
              <a
                href={CHANNEL_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram profile (placeholder link)"
                className="w-10 h-10 rounded-full bg-white hover:bg-[#E9D5E8] flex items-center justify-center shadow-sm transition-colors"
              >
                <InstagramIcon className="w-[19px] h-[19px]" />
              </a>
            </div>
            <p className="mt-3 text-xs text-[#654E61]">{CHANNEL_CONFIG.locationNote}</p>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-[#5A1A4E]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#654E61]">
          <p>© {year} GlowWithGargi. All rights reserved.</p>
          <p className="max-w-xl sm:text-right leading-relaxed">
            Disclaimer: Readings are for guidance and entertainment purposes only and do not replace medical, legal, or financial advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
