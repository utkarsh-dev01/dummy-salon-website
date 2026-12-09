import { FormEvent, useEffect, useMemo, useState } from 'react';
import { SALON_CONTACT, SERVICES, TIME_SLOTS } from '../data/salonData';

interface BookingSectionProps {
  selectedService: string;
  onSelectService: (service: string) => void;
}

interface FeedbackState {
  type: 'success' | 'error';
  message: string;
}

export function BookingSection({ selectedService, onSelectService }: BookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);

  const todayMinDate = useMemo(() => new Date().toISOString().split('T')[0], []);

  useEffect(() => {
    if (selectedService && feedback?.type === 'error') {
      setFeedback(null);
    }
  }, [selectedService, feedback]);

  const whatsappUrl = useMemo(() => {
    const guestName = name.trim() || 'Guest';
    const chosenService = selectedService.trim() || 'a salon treatment';
    const chosenDate = date.trim() || 'an upcoming date';
    const chosenTime = time.trim() || 'preferred time';
    const text = `Hello Maison Dorée, my name is ${guestName}. I would like to book ${chosenService} on ${chosenDate} at ${chosenTime}.`;
    return `https://wa.me/${SALON_CONTACT.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }, [name, selectedService, date, time]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedService = selectedService.trim();
    const trimmedDate = date.trim();
    const trimmedTime = time.trim();

    if (!trimmedName || !trimmedPhone || !trimmedService || !trimmedDate || !trimmedTime) {
      setFeedback({
        type: 'error',
        message:
          'Please complete your name, phone number, preferred service, date, and time to submit your reservation request.',
      });
      return;
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      setFeedback({
        type: 'error',
        message: 'Please enter a valid phone number so our concierge can confirm your visit.',
      });
      return;
    }

    setFeedback({
      type: 'success',
      message: `Thank you, ${trimmedName}. Your reservation request for ${trimmedService} on ${trimmedDate} at ${trimmedTime} has been prepared for our concierge. For immediate confirmation, you may also send this request via WhatsApp.`,
    });
  };

  return (
    <section id="booking" className="bg-surface-alt py-20 lg:py-24 reveal-section">
      <div className="max-w-4xl mx-auto px-6 lg:px-10">
        <div className="bg-pure-white border border-outline-gold/70 rounded-md p-8 lg:p-12 shadow-sm">
          <div className="flex flex-col items-center text-center gap-gutter-sm mb-10">
            <span className="font-label text-label-lg text-primary-deep uppercase tracking-widest">
              Reservations
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-deep-charcoal text-balance">
              Reserve Your Appointment
            </h2>
            <p className="font-body text-body-md text-taupe-readable max-w-lg text-pretty">
              Request your preferred date and treatment below, or message our concierge directly on
              WhatsApp for immediate scheduling.
            </p>
          </div>

          <form id="booking-form" noValidate onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {/* Customer Name */}
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-deep-charcoal">Customer Name</span>
              <input
                id="booking-name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Sophia Delacroix"
                className="w-full px-4 py-3 rounded-sm bg-soft-ivory border border-outline text-deep-charcoal placeholder:text-taupe-readable font-body text-body-md focus:border-champagne-gold focus:ring-1 focus:ring-champagne-gold focus:outline-none transition-colors duration-state-change"
              />
            </label>

            {/* Phone Number */}
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-deep-charcoal">Phone Number</span>
              <div className="relative flex items-center">
                <span
                  aria-hidden="true"
                  className="material-symbols-outlined absolute left-3.5 text-taupe-readable text-title-sm"
                >
                  call
                </span>
                <input
                  id="booking-phone"
                  name="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 234-8910"
                  inputMode="tel"
                  className="w-full pl-11 pr-4 py-3 rounded-sm bg-soft-ivory border border-outline text-deep-charcoal placeholder:text-taupe-readable font-body text-body-md focus:border-champagne-gold focus:ring-1 focus:ring-champagne-gold focus:outline-none transition-colors duration-state-change"
                />
              </div>
            </label>

            {/* Preferred Service */}
            <label className="md:col-span-2 flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-deep-charcoal">
                Preferred Service
              </span>
              <select
                id="booking-service"
                name="service"
                required
                value={selectedService}
                onChange={(e) => onSelectService(e.target.value)}
                className="w-full px-4 py-3 rounded-sm bg-soft-ivory border border-outline text-deep-charcoal font-body text-body-md focus:border-champagne-gold focus:ring-1 focus:ring-champagne-gold focus:outline-none transition-colors duration-state-change"
              >
                <option value="">Select a signature treatment</option>
                {SERVICES.map((service) => (
                  <option key={service.id} value={service.name}>
                    {service.name}
                  </option>
                ))}
              </select>
            </label>

            {/* Preferred Date */}
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-deep-charcoal">Preferred Date</span>
              <input
                id="booking-date"
                name="date"
                type="date"
                required
                min={todayMinDate}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-3 rounded-sm bg-soft-ivory border border-outline text-deep-charcoal font-mono text-mono-md focus:border-champagne-gold focus:ring-1 focus:ring-champagne-gold focus:outline-none transition-colors duration-state-change"
              />
            </label>

            {/* Preferred Time */}
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-lg text-deep-charcoal">Preferred Time</span>
              <select
                id="booking-time"
                name="time"
                required
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-4 py-3 rounded-sm bg-soft-ivory border border-outline text-deep-charcoal font-mono text-mono-md focus:border-champagne-gold focus:ring-1 focus:ring-champagne-gold focus:outline-none transition-colors duration-state-change"
              >
                <option value="">Select time slot</option>
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </label>

            {/* Feedback Banner */}
            {feedback && (
              <div
                id="booking-feedback"
                role="status"
                aria-live="polite"
                className={`md:col-span-2 rounded-sm p-4 border font-body text-body-md ${
                  feedback.type === 'error'
                    ? 'bg-error/10 border-error text-error'
                    : 'bg-soft-ivory border-champagne-gold text-deep-charcoal'
                }`}
              >
                {feedback.message}
              </div>
            )}

            {/* Actions */}
            <div className="md:col-span-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-md pt-2">
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center px-6 py-3.5 rounded-sm gold-gradient-accent text-deep-charcoal hover:opacity-90 transition-opacity duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold uppercase tracking-widest whitespace-nowrap"
              >
                <span className="font-label text-label-lg">Book My Appointment</span>
              </button>

              <a
                id="whatsapp-booking-btn"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-sm bg-deep-charcoal text-soft-ivory border border-metallic-gold hover:bg-champagne-gold hover:text-deep-charcoal transition-colors duration-state-change uppercase tracking-widest whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                  chat
                </span>
                <span className="font-label text-label-lg">Book via WhatsApp</span>
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
