import React from 'react';

export function LotusLogo({ className = 'w-11 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Center petal */}
      <path
        d="M32 6C36.8 12.2 38.2 21.5 32 30.5C25.8 21.5 27.2 12.2 32 6Z"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path d="M32 10.5V29" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
      {/* Inner left & right petals */}
      <path
        d="M31.5 30.5C22.5 27.5 18 19.5 19.5 11.5C24.8 14 29 19.5 31.5 30.5Z"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M32.5 30.5C41.5 27.5 46 19.5 44.5 11.5C39.2 14 35 19.5 32.5 30.5Z"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {/* Outer left & right petals */}
      <path
        d="M30.5 31.5C19.5 32.5 11 27 8.5 19.5C15.2 19 22 22.8 30.5 31.5Z"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M33.5 31.5C44.5 32.5 53 27 55.5 19.5C48.8 19 42 22.8 33.5 31.5Z"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {/* Base curve */}
      <path
        d="M16 34.5C21.5 32.2 26.8 31.4 32 31.4C37.2 31.4 42.5 32.2 48 34.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function YouTubeIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.92 4.8 12 4.8 12 4.8s-5.92 0-7.64.45A2.75 2.75 0 0 0 2.42 7.2 28.6 28.6 0 0 0 2 12a28.6 28.6 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94c1.72.45 7.64.45 7.64.45s5.92 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94A28.6 28.6 0 0 0 22 12a28.6 28.6 0 0 0-.42-4.81ZM10 15.1V8.9l5.2 3.1-5.2 3.1Z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.7" fill="currentColor" />
    </svg>
  );
}

export function PinterestIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.02 2C6.5 2 3 5.72 3 9.76c0 1.88 1 4.22 2.61 4.96.24.11.37.06.43-.17.04-.17.25-.99.34-1.37.03-.12.02-.23-.09-.35-.53-.64-.96-1.82-.96-2.92 0-2.82 2.13-5.55 5.77-5.55 3.14 0 5.34 2.13 5.34 5.18 0 3.44-1.74 5.83-4.01 5.83-1.25 0-2.19-1.04-1.89-2.31.36-1.52 1.06-3.16 1.06-4.25 0-.98-.53-1.8-1.62-1.8-1.28 0-2.31 1.33-2.31 3.1 0 1.13.38 1.9.38 1.9s-1.27 5.36-1.5 6.35c-.39 1.67-.06 3.74-.03 3.94 0 .12.15.15.22.06.12-.15 1.56-1.93 2.04-3.71.14-.5.78-2.96.78-2.96.42.79 1.63 1.46 2.92 1.46 3.84 0 6.6-3.53 6.6-7.92C21.12 5.42 17.53 2 12.02 2Z" />
    </svg>
  );
}

export function SparkleAccent({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16 1C17 9 23 15 31 16C23 17 17 23 16 31C15 23 9 17 1 16C9 15 15 9 16 1Z" />
    </svg>
  );
}

export function BotanicalBranch({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 276C26 218 42 152 68 88C84 48 102 22 122 6"
        stroke="currentColor"
        strokeWidth="1.4"
        opacity="0.6"
      />
      <path d="M36 205C18 190 12 168 18 150C36 162 44 184 36 205Z" fill="currentColor" opacity="0.24" />
      <path d="M40 198C62 184 78 164 78 144C58 152 44 174 40 198Z" fill="currentColor" opacity="0.22" />
      <path d="M52 154C32 138 26 116 32 98C52 110 58 132 52 154Z" fill="currentColor" opacity="0.22" />
      <path d="M56 146C80 130 98 110 98 92C76 98 60 120 56 146Z" fill="currentColor" opacity="0.2" />
      <path d="M72 100C52 84 48 64 56 48C74 60 80 78 72 100Z" fill="currentColor" opacity="0.2" />
      <path d="M78 90C102 76 118 58 118 42C98 48 84 68 78 90Z" fill="currentColor" opacity="0.18" />
      <path d="M96 48C86 34 86 20 96 10C106 20 106 34 96 48Z" fill="currentColor" opacity="0.18" />
      <path d="M24 248C46 238 64 222 68 202C48 206 32 224 24 248Z" fill="currentColor" opacity="0.18" />
      <path d="M20 250C6 234 2 214 8 196C24 208 30 228 20 250Z" fill="currentColor" opacity="0.16" />
    </svg>
  );
}

export function HeartFlourish({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 42" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 26C18 14 28 32 42 22C47 18 47 8 40 6C34 4 31 11 33 17C28 11 21 8 16 14C11 20 17 29 31 35C44 29 52 19 64 16C96 8 134 22 176 18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
