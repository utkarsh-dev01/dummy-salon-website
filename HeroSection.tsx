import { IMAGES } from '../data/salonData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section id="home" className="relative bg-surface overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Hero Copy Column */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-8 h-px bg-champagne-gold" aria-hidden="true" />
              <span className="font-label text-label-lg text-primary-deep uppercase tracking-widest">
                Maison Dorée Atelier
              </span>
            </div>

            <h1 className="font-display text-display-xl-mobile md:text-display-xl text-deep-charcoal text-balance">
              Beauty is an Art. Let Us Create Yours.
            </h1>

            <p className="font-body text-body-lg text-taupe-readable max-w-prose text-pretty">
              Experience luxury, elegance, and expert care with every visit.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-2">
              <a
                href="#booking"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-sm gold-gradient-accent text-deep-charcoal hover:opacity-90 transition-opacity duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold focus-visible:ring-offset-2 uppercase tracking-widest whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-lg">Book an Appointment</span>
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-sm bg-pure-white border border-metallic-gold text-deep-charcoal hover:bg-warm-beige transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold focus-visible:ring-offset-2 uppercase tracking-widest whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-lg">Explore Our Services</span>
              </a>
            </div>

            {/* Subtle Editorial Trust Bar */}
            <div className="grid grid-cols-3 gap-gutter-md pt-6 mt-2 border-t border-outline/40">
              <div className="flex flex-col">
                <span className="font-headline text-headline-md text-deep-charcoal tabular-nums">
                  15+
                </span>
                <span className="font-body text-body-md text-taupe-readable">
                  Master Artisans
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-headline text-headline-md text-deep-charcoal tabular-nums">
                  4.98
                </span>
                <span className="font-body text-body-md text-taupe-readable">
                  Client Rating
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-headline text-headline-md text-deep-charcoal tabular-nums">
                  100%
                </span>
                <span className="font-body text-body-md text-taupe-readable">
                  Botanical Luxury
                </span>
              </div>
            </div>
          </div>

          {/* Hero Photography Column */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-md overflow-hidden border border-outline-gold/60 bg-warm-beige aspect-[4/3] lg:aspect-[16/13]">
              <ResilientImage
                src={IMAGES.heroSalonInterior}
                alt="Maison Dorée sunlit luxury salon interior with ivory marble and champagne gold mirrors"
                fallbackLabel="Maison Dorée Interior"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
