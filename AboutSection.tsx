import { ABOUT_PILLARS, IMAGES } from '../data/salonData';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <section id="about" className="bg-surface-alt py-20 lg:py-24 reveal-section">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Left Photography */}
          <div className="lg:col-span-6">
            <div className="rounded-md overflow-hidden border border-outline-gold/50 bg-pure-white p-3">
              <div className="aspect-[4/3] rounded overflow-hidden bg-warm-beige">
                <ResilientImage
                  src={IMAGES.aboutSalonAtelier}
                  alt="Private treatment suite inside Maison Dorée with warm beige linen and botanical oils"
                  fallbackLabel="Private Treatment Suite"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Editorial Story */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-lg text-primary-deep uppercase tracking-widest">
                Our Heritage
              </span>
              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-deep-charcoal text-balance">
                A Sanctuary of Quiet Luxury &amp; Bespoke Craft
              </h2>
            </div>

            <p className="font-body text-body-lg text-deep-charcoal/90 text-pretty max-w-prose">
              Founded on the belief that true beauty feels effortless, Maison Dorée pairs Parisian
              editorial artistry with restorative wellness rituals in calm, private suites.
            </p>

            {/* 4 Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-2">
              {ABOUT_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="bg-pure-white border border-outline/50 rounded-md p-5 flex flex-col gap-1.5"
                >
                  <span
                    className="material-symbols-outlined text-primary-deep text-title-lg"
                    aria-hidden="true"
                  >
                    {pillar.icon}
                  </span>
                  <h3 className="font-body text-title-sm text-deep-charcoal">
                    {pillar.title}
                  </h3>
                  <p className="font-body text-body-md text-taupe-readable text-pretty">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
