import React, { useState } from 'react';
import { Check, Send } from 'lucide-react';
import { BotanicalBranch } from './Icons';
import { EMAIL_REGEX, submitNewsletterSubscriber } from '../lib/storage';

interface NewsletterBandProps {
  source?: 'home-newsletter' | 'footer-newsletter' | 'tarot-page';
}

export function NewsletterBand({ source = 'home-newsletter' }: NewsletterBandProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!EMAIL_REGEX.test(trimmed)) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      await submitNewsletterSubscriber(trimmed, source);
      setStatus('success');
      setEmail('');
      setFeedback('Thank you for subscribing. Weekly guidance will arrive in your inbox.');
    } catch (err) {
      setStatus('error');
      setFeedback(
        err instanceof Error && !err.message.startsWith('{')
          ? err.message
          : 'Could not save your subscription right now. Please try again.'
      );
    }
  };

  return (
    <section className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8 my-10 sm:my-14">
      <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-r from-[#E6D2E3] via-[#EDDCEA] to-[#E6D2E3] px-6 sm:px-10 lg:px-16 py-7 sm:py-8 shadow-[0_10px_28px_-14px_rgba(90,26,78,0.16)]">
        {/* Subtle botanical decorations matching reference screenshot */}
        <BotanicalBranch className="pointer-events-none select-none absolute -left-3 -bottom-8 w-28 sm:w-32 text-[#8D5B84] opacity-70" />
        <BotanicalBranch className="pointer-events-none select-none absolute -right-3 -bottom-8 w-28 sm:w-32 text-[#8D5B84] opacity-70 -scale-x-100" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5 lg:gap-10">
          <div className="flex items-start sm:items-center gap-4">
            <div className="shrink-0 text-[#5A1A4E] pt-0.5 sm:pt-0">
              <Send className="w-7 h-7 sm:w-8 sm:h-8 -rotate-12 fill-[#5A1A4E]" />
            </div>
            <div>
              <h2 className="font-body text-[19px] sm:text-[21px] font-semibold text-[#2B1928] leading-tight">
                Stay Connected
              </h2>
              <p className="text-[13.5px] sm:text-[14px] text-[#3F293B] mt-0.5">
                Get weekly guidance, positive vibes and exclusive updates.
              </p>
            </div>
          </div>

          <div className="w-full lg:w-auto lg:min-w-[460px]">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col sm:flex-row items-stretch sm:items-center bg-white rounded-[28px] sm:rounded-full p-1.5 shadow-[0_4px_14px_-6px_rgba(90,26,78,0.15)] gap-2 sm:gap-0"
            >
              <label htmlFor={`newsletter-email-${source}`} className="sr-only">
                Email address
              </label>
              <input
                id={`newsletter-email-${source}`}
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder="Enter your email address"
                autoComplete="email"
                className="flex-1 bg-transparent px-4 py-2.5 text-[14px] text-[#2B1928] placeholder:text-[#654E61]/80 focus:outline-none"
                disabled={status === 'submitting'}
              />
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="px-7 py-2.5 rounded-full bg-[#5A1A4E] hover:bg-[#43113A] disabled:opacity-65 text-white text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {status === 'submitting' ? 'Saving...' : 'Subscribe'}
              </button>
            </form>

            {feedback && (
              <p
                role="status"
                aria-live="polite"
                className={`mt-2 text-xs flex items-center gap-1.5 px-2 ${
                  status === 'success' ? 'text-[#2C5C3F]' : 'text-[#8F1D2C]'
                }`}
              >
                {status === 'success' && <Check className="w-3.5 h-3.5 shrink-0" />}
                {feedback}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
