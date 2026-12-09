import { SALON_CONTACT, SOCIAL_POSTS } from '../data/salonData';
import { ResilientImage } from './ResilientImage';

export function SocialSection() {
  return (
    <section id="social" className="bg-surface py-20 lg:py-24 reveal-section">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg mb-10">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-lg text-primary-deep uppercase tracking-widest">
              Social Atelier
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-deep-charcoal text-balance">
              Follow Our Beauty Journey
            </h2>
            <a
              href="https://instagram.com/maisondoree.salon"
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-lg text-primary-deep hover:text-deep-charcoal transition-colors inline-flex items-center gap-2 w-fit"
            >
              <span>@maisondoree.salon</span>
              <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                open_in_new
              </span>
            </a>
          </div>

          {/* Social Links & CTAs */}
          <div className="flex flex-wrap items-center gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <a
                href="https://instagram.com/maisondoree.salon"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-outline-gold bg-pure-white flex items-center justify-center text-deep-charcoal hover:bg-champagne-gold transition-colors duration-state-change"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm5.25-2.5a1.125 1.125 0 1 1 0 2.25 1.125 1.125 0 0 1 0-2.25z" />
                </svg>
              </a>
              <a
                href="https://facebook.com/maisondoreesalon"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full border border-outline-gold bg-pure-white flex items-center justify-center text-deep-charcoal hover:bg-champagne-gold transition-colors duration-state-change"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.5-1.5h1.7V4.9c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2V11H7.5v3h2.6v8h3.4z" />
                </svg>
              </a>
              <a
                href={`https://wa.me/${SALON_CONTACT.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full border border-outline-gold bg-pure-white flex items-center justify-center text-deep-charcoal hover:bg-champagne-gold transition-colors duration-state-change"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.5-.2-1.1-.4-1.9-.7-3.3-1.4-5.4-4.7-5.6-4.9-.2-.2-1.3-1.8-1.3-3.4s.8-2.4 1.1-2.7c.3-.3.7-.4.9-.4h.7c.2 0 .5-.1.8.6.3.7 1 2.4 1.1 2.6.1.2.1.4 0 .6-.1.2-.2.4-.4.6-.2.2-.4.4-.5.6-.2.2-.3.4-.1.7.2.3.8 1.4 1.8 2.2 1.2 1.1 2.2 1.4 2.6 1.6.3.1.5.1.7-.1.2-.2.9-1 1.1-1.4.2-.3.5-.3.8-.2.3.1 2 .9 2.3 1.1.3.2.6.3.7.4.1.2.1.8-.1 1.5z" />
                </svg>
              </a>
              <a
                href="https://youtube.com/@maisondoreesalon"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-10 h-10 rounded-full border border-outline-gold bg-pure-white flex items-center justify-center text-deep-charcoal hover:bg-champagne-gold transition-colors duration-state-change"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15V9l5.2 3L10 15z" />
                </svg>
              </a>
              <a
                href="https://pinterest.com/maisondoreesalon"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pinterest"
                className="w-10 h-10 rounded-full border border-outline-gold bg-pure-white flex items-center justify-center text-deep-charcoal hover:bg-champagne-gold transition-colors duration-state-change"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2a10 10 0 0 0-3.6 19.3c0-.8 0-1.8.2-2.6l1.2-5.1s-.3-.6-.3-1.5c0-1.4.8-2.5 1.8-2.5.9 0 1.3.6 1.3 1.4 0 .9-.6 2.2-.9 3.4-.2 1 .5 1.8 1.5 1.8 1.8 0 3.1-2.3 3.1-5 0-2.1-1.4-3.6-3.9-3.6-2.8 0-4.6 2.1-4.6 4.4 0 .8.2 1.4.6 1.8.2.2.2.3.1.5l-.2.9c-.1.3-.3.4-.6.3-1.3-.5-1.9-2-1.9-3.6 0-2.7 2.3-6 6.8-6 3.6 0 6 2.6 6 5.4 0 3.7-2.1 6.5-5.1 6.5-1 0-2-.5-2.3-1.1l-.6 2.4c-.2.9-.8 1.9-1.2 2.6.9.3 1.9.4 2.9.4a10 10 0 0 0 0-20z" />
                </svg>
              </a>
            </div>

            <a
              href="https://instagram.com/maisondoree.salon"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-sm gold-gradient-accent text-deep-charcoal hover:opacity-90 transition-opacity duration-state-change uppercase tracking-widest whitespace-nowrap"
            >
              <span className="font-label text-label-lg">Follow Us</span>
            </a>

            <a
              href={`https://wa.me/${SALON_CONTACT.whatsappNumber}?text=${encodeURIComponent(
                'Hello Maison Dorée, I would like to inquire about an appointment.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-sm bg-deep-charcoal text-soft-ivory border border-metallic-gold hover:bg-champagne-gold hover:text-deep-charcoal transition-colors duration-state-change uppercase tracking-widest whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                chat
              </span>
              <span className="font-label text-label-lg">WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Instagram-Style 6-Photo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-gutter-md">
          {SOCIAL_POSTS.map((post) => (
            <a
              key={post.id}
              href={post.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group aspect-square rounded-md overflow-hidden border border-outline/60 bg-warm-beige"
            >
              <ResilientImage
                src={post.image}
                alt={post.alt}
                fallbackLabel="Maison Dorée Instagram"
                className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
