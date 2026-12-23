import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { LotusLogo } from './Icons';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Readings', to: '/readings' },
  { label: 'Videos', to: '/videos' },
  { label: 'Tarot', to: '/tarot' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FFF6F3]/92 backdrop-blur-md border-b border-[#5A1A4E]/10 shadow-[0_6px_24px_-12px_rgba(90,26,78,0.12)]'
          : 'bg-[#FFF6F3]/85 backdrop-blur-md border-b border-[#5A1A4E]/6'
      }`}
    >
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Brand mark */}
        <Link
          to="/"
          className="flex items-center gap-2 text-[#5A1A4E] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 focus-visible:rounded-lg"
          aria-label="GlowWithGargi Home"
        >
          <LotusLogo className="w-10 h-6 sm:w-11 sm:h-7 text-[#5A1A4E]" />
          <span className="font-display text-[22px] sm:text-[26px] font-semibold tracking-tight leading-none">
            GlowWithGargi
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-[15px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? 'text-[#5A1A4E]' : 'text-[#2B1928]/85 hover:text-[#5A1A4E]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="block h-[2px] w-full bg-[#5A1A4E] rounded-full mt-0.5"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Primary business CTA + mobile hamburger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            to="/readings#book"
            className="hidden sm:inline-flex items-center px-5 py-2.5 rounded-full bg-[#5A1A4E] hover:bg-[#43113A] text-white text-[13.5px] font-medium transition-colors whitespace-nowrap shrink-0"
          >
            Book a Reading
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden w-10 h-10 rounded-full bg-[#F4E6EC] hover:bg-[#E9D5E8] text-[#5A1A4E] flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden border-t border-[#5A1A4E]/10 bg-[#FFF6F3]"
          >
            <nav aria-label="Mobile navigation" className="px-5 py-4 space-y-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-xl text-[15px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[#E9D5E8]/70 text-[#5A1A4E]'
                        : 'text-[#2B1928] hover:bg-[#F4E6EC]/60'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/readings#book"
                className="block mt-3 text-center px-5 py-3 rounded-full bg-[#5A1A4E] text-white text-[15px] font-medium"
              >
                Book a Reading
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
