import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  Phone,
  Trash2,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/arshData';

interface BookingSectionProps {
  preselectedTopic: string;
  onOpenLegal: (tab: 'terms' | 'privacy') => void;
}

interface BookingRecord {
  id: string;
  mode: 'call' | 'inquiry';
  topic: string;
  name: string;
  email: string;
  organization: string;
  date?: string;
  timeSlot?: string;
  timezone?: string;
  notes: string;
  deliveryChannel: 'web3forms' | 'local';
  createdAt: string;
}

const STORAGE_KEY = 'arsh_group_bookings_v1';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

const WEB3FORMS_ACCESS_KEY = (
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined
)?.trim();

const RAW_CAL_LINK = (import.meta.env.VITE_CAL_COM_LINK as string | undefined)?.trim();

function normalizeCalUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return '';
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

function buildCalEmbedUrl(url: string): string {
  const normalized = normalizeCalUrl(url);
  if (!normalized) return '';
  try {
    const parsed = new URL(normalized);
    parsed.searchParams.set('embed', 'true');
    parsed.searchParams.set('theme', 'dark');
    return parsed.toString();
  } catch {
    return '';
  }
}

const TOPIC_OPTIONS = [
  '45-Day Product Launch Sprint',
  'Office.Studio (Company Agent Orchestration)',
  'Curiosity.Box (Gamified Learning)',
  'ArshMind (AI Life Planner)',
  'Workstation (Founder Collaboration)',
  'Neo Financial Planner',
  'Dedicated Engineering Retainer',
  'Partnership / General Inquiry',
];

const TIME_SLOTS = ['10:00 AM', '11:30 AM', '02:00 PM', '04:00 PM', '05:30 PM'];
const TIMEZONES = ['IST (UTC+5:30)', 'UTC', 'EST (UTC-5)', 'PST (UTC-8)'];

function getUpcomingBusinessDays(
  count = 5
): { iso: string; dayName: string; label: string }[] {
  const days: { iso: string; dayName: string; label: string }[] = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);

  while (days.length < count) {
    const dow = cursor.getDay();
    if (dow !== 0 && dow !== 6) {
      const iso = cursor.toISOString().slice(0, 10);
      const dayName = cursor.toLocaleDateString('en-US', { weekday: 'short' });
      const label = cursor.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      });
      days.push({ iso, dayName, label });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

export function BookingSection({ preselectedTopic, onOpenLegal }: BookingSectionProps) {
  const upcomingDays = useMemo(() => getUpcomingBusinessDays(5), []);
  const calDirectUrl = useMemo(
    () => (RAW_CAL_LINK ? normalizeCalUrl(RAW_CAL_LINK) : ''),
    []
  );
  const calEmbedUrl = useMemo(
    () => (RAW_CAL_LINK ? buildCalEmbedUrl(RAW_CAL_LINK) : ''),
    []
  );

  const [mode, setMode] = useState<'call' | 'inquiry'>('call');
  const [topic, setTopic] = useState<string>(TOPIC_OPTIONS[0]);
  const [selectedDate, setSelectedDate] = useState<string>(upcomingDays[0]?.iso ?? '');
  const [selectedTime, setSelectedTime] = useState<string>(TIME_SLOTS[1]);
  const [timezone, setTimezone] = useState<string>(TIMEZONES[0]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [notes, setNotes] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const [acceptedLegal, setAcceptedLegal] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [latestConfirmation, setLatestConfirmation] = useState<BookingRecord | null>(
    null
  );
  const [savedBookings, setSavedBookings] = useState<BookingRecord[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as BookingRecord[];
        if (Array.isArray(parsed)) setSavedBookings(parsed);
      }
    } catch {
      // Ignore malformed storage
    }
  }, []);

  useEffect(() => {
    if (!preselectedTopic) return;
    const matched = TOPIC_OPTIONS.find((opt) =>
      opt.toLowerCase().includes(preselectedTopic.toLowerCase())
    );
    if (matched) {
      setTopic(matched);
    }
  }, [preselectedTopic]);

  const persistBookings = (records: BookingRecord[]) => {
    setSavedBookings(records);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (botcheck) {
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedNotes = notes.trim();
    const trimmedOrg = organization.trim() || 'Independent';

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid work or personal email address.');
      return;
    }

    if (mode === 'call' && (!selectedDate || !selectedTime)) {
      setError('Please select a preferred consultation date and time slot.');
      return;
    }

    if (trimmedNotes.length < 10) {
      setError(
        'Please include a brief summary of at least 10 characters so we can prepare.'
      );
      return;
    }

    if (!acceptedLegal) {
      setError(
        'Please confirm that you have reviewed our Terms & Conditions and Privacy Policy.'
      );
      return;
    }

    const referenceId = `ARSH-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    let deliveryChannel: 'web3forms' | 'local' = 'local';

    if (WEB3FORMS_ACCESS_KEY) {
      setSubmitting(true);
      try {
        const response = await fetch(WEB3FORMS_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            subject: `[Arsh.io ${referenceId}] ${
              mode === 'call' ? 'Discovery Call Request' : 'Direct Inquiry'
            }: ${topic}`,
            from_name: 'Arsh.io Website',
            replyto: trimmedEmail,
            name: trimmedName,
            email: trimmedEmail,
            organization: trimmedOrg,
            topic,
            request_type: mode === 'call' ? 'Discovery Call' : 'Direct Inquiry',
            preferred_date: mode === 'call' ? selectedDate : 'N/A',
            preferred_time: mode === 'call' ? `${selectedTime} (${timezone})` : 'N/A',
            reference_id: referenceId,
            message: trimmedNotes,
          }),
        });

        const payload = (await response.json()) as {
          success?: boolean;
          message?: string;
        };

        if (!response.ok || !payload.success) {
          throw new Error(
            payload.message || 'Unable to send your message right now. Please try again.'
          );
        }

        deliveryChannel = 'web3forms';
      } catch (err) {
        setSubmitting(false);
        setError(
          err instanceof Error
            ? err.message
            : 'Network error while submitting form. Please try again.'
        );
        return;
      } finally {
        setSubmitting(false);
      }
    }

    const newRecord: BookingRecord = {
      id: referenceId,
      mode,
      topic,
      name: trimmedName,
      email: trimmedEmail,
      organization: trimmedOrg,
      date: mode === 'call' ? selectedDate : undefined,
      timeSlot: mode === 'call' ? selectedTime : undefined,
      timezone: mode === 'call' ? timezone : undefined,
      notes: trimmedNotes,
      deliveryChannel,
      createdAt: new Date().toISOString(),
    };

    const updated = [newRecord, ...savedBookings].slice(0, 5);
    persistBookings(updated);
    setLatestConfirmation(newRecord);
    setNotes('');
    setError(null);
  };

  const handleRemoveRecord = (id: string) => {
    const filtered = savedBookings.filter((r) => r.id !== id);
    persistBookings(filtered);
    if (latestConfirmation?.id === id) {
      setLatestConfirmation(null);
    }
  };

  const buildMailtoHref = (record: BookingRecord) => {
    const subject = encodeURIComponent(`[Arsh.io ${record.id}] ${record.topic}`);
    const body = encodeURIComponent(
      `Name: ${record.name}\nOrganization: ${record.organization}\nTrack: ${record.topic}\n${
        record.date ? `Preferred Slot: ${record.date} at ${record.timeSlot} (${record.timezone})\n` : ''
      }\nSummary:\n${record.notes}`
    );
    return `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="book"
      aria-labelledby="book-heading"
      className="py-20 lg:py-28 border-t border-zinc-800/80"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Context & Direct Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-medium text-emerald-400">Book &amp; Contact</p>
              <h2
                id="book-heading"
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-50 text-balance"
              >
                Schedule a discovery call or send a direct inquiry.
              </h2>
              <p className="text-base text-zinc-400 leading-relaxed">
                Speak directly with Arsh.io engineering and product leads regarding Curiosity.Box,
                Office.Studio, ArshMind, Neo Financial Planner, or a 45-day custom product launch.
              </p>
            </div>

            <div className="border-t border-zinc-800/80 pt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-zinc-500">Direct Email</p>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-zinc-200 hover:text-white mt-1 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="truncate">{CONTACT_INFO.email}</span>
                  </a>
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Phone</p>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="inline-flex items-center gap-2 text-sm font-medium text-zinc-200 hover:text-white mt-1 font-mono tabular-nums transition-colors"
                  >
                    <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{CONTACT_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div>
                <p className="text-xs text-zinc-500 mb-2">Social Channels</p>
                <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-300">
                  {CONTACT_INFO.socials.map((soc) => (
                    <a
                      key={soc.label}
                      href={soc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-white transition-colors"
                    >
                      <span>{soc.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-2">
                <div>
                  <p className="text-xs text-zinc-500">Consultation Length</p>
                  <p className="text-sm font-medium text-zinc-200 font-mono tabular-nums mt-1">
                    30 Minutes
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Response SLA</p>
                  <p className="text-sm font-medium text-zinc-200 font-mono tabular-nums mt-1">
                    &lt; 24 Hours
                  </p>
                </div>
              </div>
            </div>

            {/* Saved Local Submissions */}
            {savedBookings.length > 0 && (
              <div className="border border-zinc-800/90 rounded-xl bg-[#111114] p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-zinc-300">
                    Your Recent Requests ({savedBookings.length})
                  </p>
                </div>
                <div className="divide-y divide-zinc-800/70">
                  {savedBookings.map((item) => (
                    <div
                      key={item.id}
                      className="py-3 first:pt-1 last:pb-0 flex items-start justify-between gap-3"
                    >
                      <div className="space-y-0.5 min-w-0">
                        <p className="text-xs font-mono tabular-nums text-emerald-400">
                          {item.id} ·{' '}
                          {item.mode === 'call' ? 'Discovery Call' : 'Direct Inquiry'}
                        </p>
                        <p className="text-sm font-medium text-zinc-100 truncate">
                          {item.topic}
                        </p>
                        {item.date && item.timeSlot && (
                          <p className="text-xs text-zinc-400 font-mono tabular-nums">
                            {item.date} at {item.timeSlot} ({item.timezone})
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveRecord(item.id)}
                        aria-label={`Remove request ${item.id}`}
                        className="p-1.5 text-zinc-500 hover:text-zinc-200 transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Cal.com Live Scheduler + Web3Forms Inquiry Hub */}
          <div className="lg:col-span-7 border border-zinc-800/90 rounded-2xl bg-[#111114] p-6 sm:p-8">
            {/* Mode Switcher */}
            <div className="flex items-center gap-1 p-1 bg-zinc-950 border border-zinc-800/80 rounded-xl w-full sm:w-fit mb-8">
              <button
                type="button"
                onClick={() => {
                  setMode('call');
                  setLatestConfirmation(null);
                  setError(null);
                }}
                className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  mode === 'call'
                    ? 'bg-emerald-600 text-white'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Schedule Discovery Call</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('inquiry');
                  setLatestConfirmation(null);
                  setError(null);
                }}
                className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  mode === 'inquiry'
                    ? 'bg-emerald-600 text-white'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Send Direct Inquiry</span>
              </button>
            </div>

            {mode === 'call' && calEmbedUrl ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-base font-semibold text-zinc-100">
                      Live Calendar Booking
                    </h3>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Pick an available 30-minute window to receive an instant calendar invite.
                    </p>
                  </div>
                  <a
                    href={calDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-zinc-200 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <span>Open in Cal.com</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 h-[560px]">
                  <iframe
                    src={calEmbedUrl}
                    title="Arsh.io Discovery Call Scheduler"
                    className="w-full h-full border-0"
                    loading="lazy"
                  />
                </div>
              </div>
            ) : latestConfirmation ? (
              <div className="py-6 space-y-6">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="space-y-1.5">
                    <p className="text-xs font-mono tabular-nums text-emerald-400">
                      Reference {latestConfirmation.id}
                    </p>
                    <h3 className="font-display text-xl font-semibold text-zinc-50">
                      {latestConfirmation.deliveryChannel === 'web3forms'
                        ? latestConfirmation.mode === 'call'
                          ? 'Discovery call request sent'
                          : 'Inquiry delivered to Arsh.io'
                        : latestConfirmation.mode === 'call'
                          ? 'Discovery call summary prepared'
                          : 'Inquiry summary prepared'}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      Thank you, {latestConfirmation.name}.{' '}
                      {latestConfirmation.deliveryChannel === 'web3forms' ? (
                        <>
                          Your submission for{' '}
                          <span className="text-zinc-200">{latestConfirmation.topic}</span>{' '}
                          has been sent to our team, and we will respond to{' '}
                          <span className="text-zinc-200">{latestConfirmation.email}</span>.
                        </>
                      ) : (
                        <>
                          Your request for{' '}
                          <span className="text-zinc-200">{latestConfirmation.topic}</span>{' '}
                          is saved locally. Send it directly via email below if you want an
                          immediate copy in our inbox.
                        </>
                      )}
                    </p>
                  </div>
                </div>

                {latestConfirmation.mode === 'call' && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl border border-zinc-800 bg-zinc-950/70">
                    <div>
                      <p className="text-xs text-zinc-500">Date</p>
                      <p className="text-sm font-medium text-zinc-100 font-mono tabular-nums mt-0.5">
                        {latestConfirmation.date}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-zinc-500">Time</p>
                      <p className="text-sm font-medium text-zinc-100 font-mono tabular-nums mt-0.5">
                        {latestConfirmation.timeSlot}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-zinc-500">Timezone</p>
                      <p className="text-sm font-medium text-zinc-100 mt-0.5">
                        {latestConfirmation.timezone}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  {latestConfirmation.deliveryChannel === 'local' && (
                    <a
                      href={buildMailtoHref(latestConfirmation)}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Send via Email App</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setLatestConfirmation(null)}
                    className="px-4 py-2 text-xs font-medium text-zinc-200 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 rounded-lg transition-colors cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Web3Forms Honeypot Field */}
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={botcheck}
                  onChange={(e) => setBotcheck(e.target.checked)}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                {/* Product or Service Track */}
                <div>
                  <label
                    htmlFor="booking-topic"
                    className="block text-xs font-medium text-zinc-300 mb-2"
                  >
                    Product or Service Track
                  </label>
                  <select
                    id="booking-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-emerald-500 transition-colors"
                  >
                    {TOPIC_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Date & Time Slot Selector (Fallback when VITE_CAL_COM_LINK is not set) */}
                {mode === 'call' && (
                  <div className="space-y-5 pt-1">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-zinc-300">
                          Preferred Business Day
                        </span>
                        <span className="text-xs text-zinc-500">Next 5 business days</span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                        {upcomingDays.map((day) => {
                          const active = selectedDate === day.iso;
                          return (
                            <button
                              key={day.iso}
                              type="button"
                              onClick={() => setSelectedDate(day.iso)}
                              className={`p-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                                active
                                  ? 'border-emerald-500 bg-emerald-600/15 text-white'
                                  : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                              }`}
                            >
                              <span className="block text-xs">{day.dayName}</span>
                              <span className="block text-xs font-mono tabular-nums font-medium mt-0.5 text-zinc-100">
                                {day.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
                      <div className="sm:col-span-8">
                        <span className="block text-xs font-medium text-zinc-300 mb-2">
                          Time Slot
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {TIME_SLOTS.map((slot) => {
                            const active = selectedTime === slot;
                            return (
                              <button
                                key={slot}
                                type="button"
                                onClick={() => setSelectedTime(slot)}
                                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-mono tabular-nums transition-colors cursor-pointer ${
                                  active
                                    ? 'border-emerald-500 bg-emerald-600/15 text-white'
                                    : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                                }`}
                              >
                                <Clock className="w-3 h-3" />
                                <span>{slot}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="sm:col-span-4">
                        <label
                          htmlFor="booking-timezone"
                          className="block text-xs font-medium text-zinc-300 mb-2"
                        >
                          Timezone
                        </label>
                        <select
                          id="booking-timezone"
                          value={timezone}
                          onChange={(e) => setTimezone(e.target.value)}
                          className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500"
                        >
                          {TIMEZONES.map((tz) => (
                            <option key={tz} value={tz}>
                              {tz}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* Contact Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-zinc-300 mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Mehta"
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-zinc-300 mb-2"
                    >
                      Work Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="aarav@company.com"
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-org"
                    className="block text-xs font-medium text-zinc-300 mb-2"
                  >
                    Company or Organization (Optional)
                  </label>
                  <input
                    id="contact-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Organization name"
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-notes"
                    className="block text-xs font-medium text-zinc-300 mb-2"
                  >
                    {mode === 'call'
                      ? 'What would you like to cover on the call?'
                      : 'Project scope or question'}
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={3}
                    required
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share your target product, team size, or launch timeline."
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500 transition-colors resize-y"
                  />
                </div>

                {/* Legal Acceptance */}
                <div className="flex items-start gap-3">
                  <input
                    id="legal-consent"
                    type="checkbox"
                    checked={acceptedLegal}
                    onChange={(e) => setAcceptedLegal(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-zinc-700 bg-zinc-950 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                  <label
                    htmlFor="legal-consent"
                    className="text-xs text-zinc-400 leading-relaxed"
                  >
                    I agree to the{' '}
                    <button
                      type="button"
                      onClick={() => onOpenLegal('terms')}
                      className="text-zinc-200 underline underline-offset-2 hover:text-white cursor-pointer"
                    >
                      Terms &amp; Conditions
                    </button>{' '}
                    and acknowledge the{' '}
                    <button
                      type="button"
                      onClick={() => onOpenLegal('privacy')}
                      className="text-zinc-200 underline underline-offset-2 hover:text-white cursor-pointer"
                    >
                      Privacy Policy
                    </button>{' '}
                    for handling this request.
                  </label>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-500/40 bg-red-950/30 px-4 py-3 text-xs text-red-200"
                  >
                    {error}
                  </div>
                )}

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-zinc-500">
                    No automated spam. Direct partner follow-up only.
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>
                      {submitting
                        ? 'Sending...'
                        : mode === 'call'
                          ? 'Request Discovery Call'
                          : 'Submit Inquiry'}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
