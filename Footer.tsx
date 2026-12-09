import { SALON_CONTACT } from '../data/salonData';

export function Footer() {
  return (
    <footer className="bg-surface-dark text-on-surface-dark border-t border-metallic-gold/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-xl pb-12 border-b border-outline/20">
          {/* Brand & Description */}
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-8 h-8 rounded-full border border-champagne-gold flex items-center justify-center">
                <span className="material-symbols-outlined text-champagne-gold text-title-sm" aria-hidden="true">
                  spa
                </span>
              </span>
              <span className="font-display text-headline-md text-pure-white">Maison Dorée</span>
            </div>
            <p className="font-body text-body-md text-outline max-w-sm text-pretty">
              An international luxury beauty salon dedicated to effortless Parisian hair artistry,
              luminous bridal beauty, and restorative botanical skincare.
            </p>
            <div className="flex items-center gap-gutter-sm pt-2">
              <a
                href="https://instagram.com/maisondoree.salon"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-champagne-gold/60 flex items-center justify-center text-champagne-gold hover:bg-champagne-gold hover:text-deep-charcoal transition-colors duration-state-change"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm5.25-2.5a1.125 1.125 0 1 1 0 2.25 1.125 1.125 0 0 1 0-2.25z" />
                </svg>
              </a>
              <a
                href={`https://wa.me/${SALON_CONTACT.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full border border-champagne-gold/60 flex items-center justify-center text-champagne-gold hover:bg-champagne-gold hover:text-deep-charcoal transition-colors duration-state-change"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.5-.2-1.1-.4-1.9-.7-3.3-1.4-5.4-4.7-5.6-4.9-.2-.2-1.3-1.8-1.3-3.4s.8-2.4 1.1-2.7c.3-.3.7-.4.9-.4h.7c.2 0 .5-.1.8.6.3.7 1 2.4 1.1 2.6.1.2.1.4 0 .6-.1.2-.2.4-.4.6-.2.2-.4.4-.5.6-.2.2-.3.4-.1.7.2.3.8 1.4 1.8 2.2 1.2 1.1 2.2 1.4 2.6 1.6.3.1.5.1.7-.1.2-.2.9-1 1.1-1.4.2-.3.5-.3.8-.2.3.1 2 .9 2.3 1.1.3.2.6.3.7.4.1.2.1.8-.1 1.5z" />
                </svg>
              </a>
              <a
                href="https://facebook.com/maisondoreesalon"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full border border-champagne-gold/60 flex items-center justify-center text-champagne-gold hover:bg-champagne-gold hover:text-deep-charcoal transition-colors duration-state-change"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.5-1.5h1.7V4.9c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2V11H7.5v3h2.6v8h3.4z" />
                </svg>
              </a>
              <a
                href="https://pinterest.com/maisondoreesalon"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pinterest"
                className="w-10 h-10 rounded-full border border-champagne-gold/60 flex items-center justify-center text-champagne-gold hover:bg-champagne-gold hover:text-deep-charcoal transition-colors duration-state-change"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2a10 10 0 0 0-3.6 19.3c0-.8 0-1.8.2-2.6l1.2-5.1s-.3-.6-.3-1.5c0-1.4.8-2.5 1.8-2.5.9 0 1.3.6 1.3 1.4 0 .9-.6 2.2-.9 3.4-.2 1 .5 1.8 1.5 1.8 1.8 0 3.1-2.3 3.1-5 0-2.1-1.4-3.6-3.9-3.6-2.8 0-4.6 2.1-4.6 4.4 0 .8.2 1.4.6 1.8.2.2.2.3.1.5l-.2.9c-.1.3-.3.4-.6.3-1.3-.5-1.9-2-1.9-3.6 0-2.7 2.3-6 6.8-6 3.6 0 6 2.6 6 5.4 0 3.7-2.1 6.5-5.1 6.5-1 0-2-.5-2.3-1.1l-.6 2.4c-.2.9-.8 1.9-1.2 2.6.9.3 1.9.4 2.9.4a10 10 0 0 0 0-20z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-lg text-champagne-gold uppercase tracking-widest mb-1">
              Navigation
            </h3>
            <a href="#home" className="font-body text-body-md text-outline hover:text-pure-white transition-colors">
              Home
            </a>
            <a href="#about" className="font-body text-body-md text-outline hover:text-pure-white transition-colors">
              About Us
            </a>
            <a href="#services" className="font-body text-body-md text-outline hover:text-pure-white transition-colors">
              Services
            </a>
            <a href="#gallery" className="font-body text-body-md text-outline hover:text-pure-white transition-colors">
              Gallery
            </a>
            <a href="#team" className="font-body text-body-md text-outline hover:text-pure-white transition-colors">
              Our Team
            </a>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-lg text-champagne-gold uppercase tracking-widest mb-1">
              Services
            </h3>
            <a href="#services" className="font-body text-body-md text-outline hover:text-pure-white transition-colors">
              Haircuts &amp; Styling
            </a>
            <a href="#services" className="font-body text-body-md text-outline hover:text-pure-white transition-colors">
              Hair Coloring &amp; Highlights
            </a>
            <a href="#services" className="font-body text-body-md text-outline hover:text-pure-white transition-colors">
              Bridal &amp; Party Makeup
            </a>
            <a href="#services" className="font-body text-body-md text-outline hover:text-pure-white transition-colors">
              Facials &amp; Skincare
            </a>
            <a href="#services" className="font-body text-body-md text-outline hover:text-pure-white transition-colors">
              Manicure, Pedicure &amp; Nail Art
            </a>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-lg text-champagne-gold uppercase tracking-widest mb-1">
              Contact
            </h3>
            <p className="font-body text-body-md text-outline text-balance">
              {SALON_CONTACT.address}
            </p>
            <a
              href={SALON_CONTACT.phoneHref}
              className="font-mono text-mono-md text-outline hover:text-champagne-gold tabular-nums"
            >
              {SALON_CONTACT.phoneDisplay}
            </a>
            <a
              href={`mailto:${SALON_CONTACT.email}`}
              className="font-body text-body-md text-outline hover:text-champagne-gold"
            >
              {SALON_CONTACT.email}
            </a>
            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://instagram.com/maisondoree.salon"
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-lg text-champagne-gold hover:underline"
              >
                Instagram
              </a>
              <a
                href={`https://wa.me/${SALON_CONTACT.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-lg text-champagne-gold hover:underline"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <p className="font-body text-body-md text-outline">
            © 2026 Maison Dorée Luxury Beauty Salon. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 font-label text-label-sm text-outline uppercase tracking-widest">
            <span>Crafted with Quiet Elegance</span>
            <span aria-hidden="true">·</span>
            <span>Created by Utkarsh</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
