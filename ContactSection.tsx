import { SALON_CONTACT } from '../data/salonData';

export function ContactSection() {
  return (
    <section id="contact" className="bg-surface py-20 lg:py-24 reveal-section">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          {/* Left: Contact Details */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-gutter-lg bg-pure-white border border-outline-gold/50 rounded-md p-8 lg:p-10">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-lg text-primary-deep uppercase tracking-widest">
                Visit Us
              </span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-deep-charcoal">
                Concierge &amp; Location
              </h2>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-start gap-gutter-md">
                <span
                  className="material-symbols-outlined text-primary-deep text-title-lg mt-0.5"
                  aria-hidden="true"
                >
                  location_on
                </span>
                <div>
                  <h3 className="font-body text-title-sm text-deep-charcoal">Salon Address</h3>
                  <p className="font-body text-body-md text-taupe-readable text-pretty">
                    {SALON_CONTACT.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <span
                  className="material-symbols-outlined text-primary-deep text-title-lg mt-0.5"
                  aria-hidden="true"
                >
                  call
                </span>
                <div>
                  <h3 className="font-body text-title-sm text-deep-charcoal">Contact Number</h3>
                  <a
                    href={SALON_CONTACT.phoneHref}
                    className="font-mono text-mono-md text-taupe-readable hover:text-primary-deep tabular-nums"
                  >
                    {SALON_CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <span
                  className="material-symbols-outlined text-primary-deep text-title-lg mt-0.5"
                  aria-hidden="true"
                >
                  mail
                </span>
                <div>
                  <h3 className="font-body text-title-sm text-deep-charcoal">Email Address</h3>
                  <a
                    href={`mailto:${SALON_CONTACT.email}`}
                    className="font-body text-body-md text-taupe-readable hover:text-primary-deep"
                  >
                    {SALON_CONTACT.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-gutter-md">
                <span
                  className="material-symbols-outlined text-primary-deep text-title-lg mt-0.5"
                  aria-hidden="true"
                >
                  schedule
                </span>
                <div>
                  <h3 className="font-body text-title-sm text-deep-charcoal">Opening Hours</h3>
                  <p className="font-body text-body-md text-taupe-readable">
                    {SALON_CONTACT.hoursLine1}
                  </p>
                  <p className="font-body text-body-md text-taupe-readable">
                    {SALON_CONTACT.hoursLine2}
                  </p>
                </div>
              </div>
            </div>

            <a
              href={`https://wa.me/${SALON_CONTACT.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-sm bg-deep-charcoal text-soft-ivory border border-metallic-gold hover:bg-champagne-gold hover:text-deep-charcoal transition-colors duration-state-change uppercase tracking-widest whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                chat
              </span>
              <span className="font-label text-label-lg">Message on WhatsApp</span>
            </a>
          </div>

          {/* Right: Architectural Google Maps Location Card */}
          <div className="lg:col-span-7 rounded-md overflow-hidden border border-outline-gold/60 bg-warm-beige relative min-h-80 flex flex-col justify-between p-8">
            {/* Subtle Architectural Map Grid Lines */}
            <div className="absolute inset-0 opacity-35 pointer-events-none" aria-hidden="true">
              <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern
                    id="atelier-map-grid"
                    width="64"
                    height="64"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 64 0 L 0 0 0 64"
                      fill="none"
                      stroke="#C6A15B"
                      strokeWidth="0.75"
                    />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#atelier-map-grid)" />
              </svg>
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
              <span className="font-label text-label-lg bg-pure-white/95 border border-outline-gold px-4 py-1.5 rounded-sm text-deep-charcoal uppercase tracking-widest">
                Google Maps · Beverly Hills
              </span>
              <span className="font-mono text-mono-md bg-pure-white/95 border border-outline px-3 py-1 rounded-sm text-primary-deep tabular-nums">
                {SALON_CONTACT.coordinates}
              </span>
            </div>

            {/* Center Location Pin */}
            <div className="relative z-10 my-auto flex flex-col items-center text-center gap-gutter-sm py-8">
              <div className="w-16 h-16 rounded-full gold-gradient-accent border-4 border-pure-white shadow-md flex items-center justify-center">
                <span
                  className="material-symbols-outlined text-deep-charcoal text-headline-md"
                  aria-hidden="true"
                >
                  location_on
                </span>
              </div>
              <div className="bg-pure-white/95 border border-outline-gold rounded-md px-6 py-4 shadow-sm max-w-sm">
                <p className="font-title text-title-lg text-deep-charcoal">Maison Dorée</p>
                <p className="font-body text-body-md text-taupe-readable text-pretty">
                  {SALON_CONTACT.shortAddress}
                </p>
              </div>
            </div>

            <div className="relative z-10 flex justify-end">
              <a
                href={SALON_CONTACT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-pure-white border border-metallic-gold text-deep-charcoal hover:bg-champagne-gold transition-colors duration-state-change uppercase tracking-widest whitespace-nowrap"
              >
                <span className="font-label text-label-lg">Open in Google Maps</span>
                <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                  open_in_new
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
