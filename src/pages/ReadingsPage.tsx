import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CalendarDays, Check, Clock, Sparkles } from 'lucide-react';
import {
  READING_SERVICES,
  ReadingFormat,
  ReadingService,
  TIME_SLOTS,
  TimeSlot,
} from '../data/services';
import { EMAIL_REGEX, submitBookingRequest } from '../lib/storage';
import { usePageMeta } from '../lib/usePageMeta';

function getTomorrowIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

export function ReadingsPage() {
  usePageMeta({
    title: 'Book a Reading – GlowWithGargi',
    description:
      'Explore personal tarot, astrology, and student clarity sessions and request a booking with GlowWithGargi.',
  });

  const [searchParams] = useSearchParams();
  const initialServiceId = searchParams.get('service');
  const initialService =
    READING_SERVICES.find((s) => s.id === initialServiceId) || READING_SERVICES[0];

  const [selectedService, setSelectedService] = useState<ReadingService>(initialService);
  const [format, setFormat] = useState<ReadingFormat>(initialService.formats[0]);
  const [preferredDate, setPreferredDate] = useState<string>(getTomorrowIso);
  const [preferredSlot, setPreferredSlot] = useState<TimeSlot>('Evening');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorText, setErrorText] = useState('');

  useEffect(() => {
    if (!selectedService.formats.includes(format)) {
      setFormat(selectedService.formats[0]);
    }
  }, [selectedService, format]);

  const handleChooseService = (service: ReadingService) => {
    setSelectedService(service);
    setFormat(service.formats[0]);
    const el = document.getElementById('book');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText('');

    if (name.trim().length < 2) {
      setStatus('error');
      setErrorText('Please enter your name (at least 2 characters).');
      return;
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      setStatus('error');
      setErrorText('Please enter a valid email address.');
      return;
    }
    if (!preferredDate) {
      setStatus('error');
      setErrorText('Please select a preferred date.');
      return;
    }

    setStatus('submitting');
    try {
      await submitBookingRequest({
        serviceId: selectedService.id,
        serviceName: selectedService.name,
        name,
        email,
        preferredDate,
        preferredSlot,
        format,
        notes,
      });
      setStatus('success');
      setName('');
      setEmail('');
      setNotes('');
    } catch (err) {
      setStatus('error');
      setErrorText(
        err instanceof Error && !err.message.startsWith('{')
          ? err.message
          : 'Could not submit your booking request. Please try again.'
      );
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#FAF0EB] to-[#FFF6F3] pt-12 pb-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-script text-[36px] sm:text-[42px] text-[#5A1A4E] leading-none mb-1">
            Personal Guidance
          </p>
          <h1 className="font-display text-[36px] sm:text-[48px] font-bold text-[#5A1A4E] tracking-tight">
            Private Readings &amp; Sessions
          </h1>
          <p className="mt-3 text-sm sm:text-[15.5px] text-[#654E61] leading-relaxed">
            Choose a session tailored to where you are right now. Submit a request below and you will receive confirmation and payment instructions by email—no card is charged here.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {READING_SERVICES.map((service) => {
            const isSelected = selectedService.id === service.id;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col rounded-[24px] p-6 sm:p-7 transition-all bg-white shadow-[0_10px_28px_-16px_rgba(90,26,78,0.16)] ${
                  isSelected ? 'ring-2 ring-[#5A1A4E]' : 'border border-[#5A1A4E]/10'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-[#654E61] mb-3">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#5A1A4E]" />
                    {service.duration}
                  </span>
                  <span className="font-medium text-[#5A1A4E]">{service.priceLabel}</span>
                </div>

                <h2 className="font-display text-2xl font-bold text-[#5A1A4E] leading-snug">
                  {service.name}
                </h2>
                <p className="mt-2.5 text-sm text-[#3F293B] leading-relaxed">
                  {service.summary}
                </p>

                <ul className="mt-5 space-y-2 text-sm text-[#654E61] flex-1">
                  {service.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#D9A441] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 pt-4 border-t border-[#5A1A4E]/10 text-xs text-[#654E61]">
                  Formats: {service.formats.join(' · ')}
                </p>

                <button
                  type="button"
                  onClick={() => handleChooseService(service)}
                  className={`mt-4 w-full py-2.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#5A1A4E] text-white'
                      : 'border border-[#5A1A4E]/35 text-[#5A1A4E] hover:bg-[#5A1A4E] hover:text-white'
                  }`}
                >
                  {isSelected ? 'Selected — Request Below' : 'Request This Session'}
                </button>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Booking Request Form */}
      <section id="book" className="max-w-[820px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 scroll-mt-24">
        <div className="rounded-[26px] bg-white p-6 sm:p-10 shadow-[0_14px_34px_-16px_rgba(90,26,78,0.18)]">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-[#E9D5E8]/70 text-[#5A1A4E] flex items-center justify-center shrink-0">
              <CalendarDays className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-2xl sm:text-[28px] font-bold text-[#5A1A4E] leading-tight">
                Request a Booking
              </h2>
              <p className="text-xs sm:text-sm text-[#654E61]">
                Selected: <strong className="text-[#5A1A4E]">{selectedService.name}</strong> ({selectedService.duration})
              </p>
            </div>
          </div>

          {status === 'success' ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#E9F5EE] text-[#2C5C3F] flex items-center justify-center mx-auto">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#5A1A4E]">
                Request Sent
              </h3>
              <p className="text-sm text-[#654E61] max-w-md mx-auto leading-relaxed">
                Thank you for requesting a session. Your details have been saved and you will hear back by email to confirm your time slot.
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="px-6 py-2.5 rounded-full bg-[#5A1A4E] text-white text-sm font-medium hover:bg-[#43113A] transition-colors cursor-pointer"
              >
                Request Another Session
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="bk-name" className="block text-sm font-medium text-[#2B1928] mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="bk-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-2xl bg-[#FFF6F3] border border-[#5A1A4E]/15 px-4 py-3 text-sm text-[#2B1928] focus:outline-none focus:border-[#5A1A4E]/60"
                  />
                </div>
                <div>
                  <label htmlFor="bk-email" className="block text-sm font-medium text-[#2B1928] mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="bk-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-2xl bg-[#FFF6F3] border border-[#5A1A4E]/15 px-4 py-3 text-sm text-[#2B1928] focus:outline-none focus:border-[#5A1A4E]/60"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label htmlFor="bk-date" className="block text-sm font-medium text-[#2B1928] mb-1.5">
                    Preferred Date
                  </label>
                  <input
                    id="bk-date"
                    type="date"
                    required
                    min={getTomorrowIso()}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full rounded-2xl bg-[#FFF6F3] border border-[#5A1A4E]/15 px-4 py-3 text-sm text-[#2B1928] tabular-nums focus:outline-none focus:border-[#5A1A4E]/60"
                  />
                </div>
                <div>
                  <label htmlFor="bk-slot" className="block text-sm font-medium text-[#2B1928] mb-1.5">
                    Preferred Time
                  </label>
                  <select
                    id="bk-slot"
                    value={preferredSlot}
                    onChange={(e) => setPreferredSlot(e.target.value as TimeSlot)}
                    className="w-full rounded-2xl bg-[#FFF6F3] border border-[#5A1A4E]/15 px-4 py-3 text-sm text-[#2B1928] focus:outline-none focus:border-[#5A1A4E]/60"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="bk-format" className="block text-sm font-medium text-[#2B1928] mb-1.5">
                    Format
                  </label>
                  <select
                    id="bk-format"
                    value={format}
                    onChange={(e) => setFormat(e.target.value as ReadingFormat)}
                    className="w-full rounded-2xl bg-[#FFF6F3] border border-[#5A1A4E]/15 px-4 py-3 text-sm text-[#2B1928] focus:outline-none focus:border-[#5A1A4E]/60"
                  >
                    {selectedService.formats.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="bk-notes" className="block text-sm font-medium text-[#2B1928] mb-1.5">
                  Question or Context (optional)
                </label>
                <textarea
                  id="bk-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share what you would like to reflect on during your session (and birth details only if you want optional astrology context)."
                  className="w-full rounded-2xl bg-[#FFF6F3] border border-[#5A1A4E]/15 px-4 py-3 text-sm text-[#2B1928] focus:outline-none focus:border-[#5A1A4E]/60 resize-y"
                />
              </div>

              {status === 'error' && errorText && (
                <p role="alert" className="text-sm text-[#8F1D2C]">
                  {errorText}
                </p>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[#654E61] max-w-md leading-relaxed">
                  Sessions are for guidance and reflection only and do not replace medical, legal, or financial advice.
                </p>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="px-8 py-3 rounded-full bg-[#5A1A4E] hover:bg-[#43113A] disabled:opacity-65 text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {status === 'submitting' ? 'Sending...' : 'Send Booking Request'}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
