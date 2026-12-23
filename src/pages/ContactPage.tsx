import React, { useState } from 'react';
import { Check, Mail } from 'lucide-react';
import { CHANNEL_CONFIG } from '../data/videos';
import { ContactTopic, EMAIL_REGEX, submitContactMessage } from '../lib/storage';
import { usePageMeta } from '../lib/usePageMeta';
import { InstagramIcon, YouTubeIcon } from '../components/Icons';

const TOPICS: ContactTopic[] = [
  'General Inquiry',
  'Collaboration',
  'Video Suggestion',
  'Reading Question',
  'Feedback',
];

export function ContactPage() {
  usePageMeta({
    title: 'Contact – GlowWithGargi',
    description:
      'Get in touch with GlowWithGargi for collaborations, video suggestions, or general inquiries.',
  });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<ContactTopic>('General Inquiry');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorText, setErrorText] = useState('');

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
    if (message.trim().length < 10) {
      setStatus('error');
      setErrorText('Please write a message of at least 10 characters.');
      return;
    }

    setStatus('submitting');
    try {
      await submitContactMessage({ name, email, topic, message });
      setStatus('success');
      setName('');
      setEmail('');
      setTopic('General Inquiry');
      setMessage('');
    } catch (err) {
      setStatus('error');
      setErrorText(
        err instanceof Error && !err.message.startsWith('{')
          ? err.message
          : 'Could not send your message right now. Please try again.'
      );
    }
  };

  return (
    <section className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-16">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <p className="font-script text-[38px] text-[#5A1A4E] leading-none mb-1">Say Hello</p>
        <h1 className="font-display text-[36px] sm:text-[46px] font-bold text-[#5A1A4E] tracking-tight">
          Contact
        </h1>
        <p className="mt-2.5 text-sm sm:text-[15px] text-[#654E61]">
          For collaborations, video requests, or questions about private readings.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 rounded-[24px] bg-white p-6 sm:p-9 shadow-[0_12px_32px_-16px_rgba(90,26,78,0.16)]">
          {status === 'success' ? (
            <div className="py-10 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#E9F5EE] text-[#2C5C3F] flex items-center justify-center mx-auto">
                <Check className="w-7 h-7" />
              </div>
              <h2 className="font-display text-2xl font-semibold text-[#5A1A4E]">
                Message Received
              </h2>
              <p className="text-sm text-[#654E61] max-w-sm mx-auto leading-relaxed">
                Thank you for reaching out. Your message has been saved and will be reviewed soon.
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="px-6 py-2.5 rounded-full bg-[#5A1A4E] text-white text-sm font-medium hover:bg-[#43113A] transition-colors cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[#2B1928] mb-1.5">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-2xl bg-[#FFF6F3] border border-[#5A1A4E]/15 px-4 py-3 text-sm text-[#2B1928] focus:outline-none focus:border-[#5A1A4E]/60"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-[#2B1928] mb-1.5">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-2xl bg-[#FFF6F3] border border-[#5A1A4E]/15 px-4 py-3 text-sm text-[#2B1928] focus:outline-none focus:border-[#5A1A4E]/60"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-sm font-medium text-[#2B1928] mb-1.5">
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value as ContactTopic)}
                  className="w-full rounded-2xl bg-[#FFF6F3] border border-[#5A1A4E]/15 px-4 py-3 text-sm text-[#2B1928] focus:outline-none focus:border-[#5A1A4E]/60"
                >
                  {TOPICS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-[#2B1928] mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help?"
                  className="w-full rounded-2xl bg-[#FFF6F3] border border-[#5A1A4E]/15 px-4 py-3 text-sm text-[#2B1928] focus:outline-none focus:border-[#5A1A4E]/60 resize-y"
                />
              </div>

              {status === 'error' && errorText && (
                <p role="alert" className="text-sm text-[#8F1D2C]">
                  {errorText}
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full sm:w-auto px-8 py-3 rounded-full bg-[#5A1A4E] hover:bg-[#43113A] disabled:opacity-65 text-white text-sm font-medium transition-colors cursor-pointer"
              >
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>

        <aside className="lg:col-span-5 rounded-[24px] bg-[#E9D5E8]/55 p-6 sm:p-8 space-y-4">
          <h2 className="font-display text-2xl font-semibold text-[#5A1A4E]">
            Direct Links
          </h2>
          <div className="space-y-3 text-sm">
            <a
              href={CHANNEL_CONFIG.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-2xl bg-white/80 hover:bg-white text-[#5A1A4E] transition-colors"
            >
              <YouTubeIcon className="w-5 h-5" />
              <span>YouTube Channel (placeholder)</span>
            </a>
            <a
              href={CHANNEL_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-2xl bg-white/80 hover:bg-white text-[#5A1A4E] transition-colors"
            >
              <InstagramIcon className="w-5 h-5" />
              <span>Instagram (placeholder)</span>
            </a>
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/60 text-[#654E61]">
              <Mail className="w-5 h-5 text-[#5A1A4E]" />
              <span>{CHANNEL_CONFIG.contactEmail}</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
