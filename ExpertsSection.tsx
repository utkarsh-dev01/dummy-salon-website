import { EXPERTS } from '../data/salonData';
import { ResilientImage } from './ResilientImage';

export function ExpertsSection() {
  return (
    <section id="team" className="bg-surface py-20 lg:py-24 reveal-section">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col items-center text-center gap-gutter-sm mb-12">
          <span className="font-label text-label-lg text-primary-deep uppercase tracking-widest">
            The Artisans
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-deep-charcoal text-balance">
            Meet Our Experts
          </h2>
          <p className="font-body text-body-md text-taupe-readable max-w-xl text-pretty">
            Each specialist brings editorial precision, calm hospitality, and years of
            international mastery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {EXPERTS.map((expert) => (
            <article
              key={expert.id}
              className="bg-surface-card border border-outline rounded-md overflow-hidden flex flex-col h-full transition-transform duration-surface-enter ease-surface-enter hover:-translate-y-1 hover:border-outline-gold"
            >
              <div className="aspect-[3/4] bg-warm-beige overflow-hidden">
                <ResilientImage
                  src={expert.image}
                  alt={expert.alt}
                  fallbackLabel={expert.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                <header>
                  <h3 className="font-title text-title-lg text-deep-charcoal">
                    {expert.name}
                  </h3>
                  <p className="font-label text-label-lg text-primary-deep uppercase tracking-widest">
                    {expert.role}
                  </p>
                </header>
                <p className="font-body text-body-md text-taupe-readable text-pretty">
                  {expert.bio}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
