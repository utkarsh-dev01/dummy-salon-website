import { SERVICES } from '../data/salonData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onBookService: (serviceName: string) => void;
}

export function ServicesSection({ onBookService }: ServicesSectionProps) {
  return (
    <section id="services" className="bg-surface py-20 lg:py-24 reveal-section">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-12">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-lg text-primary-deep uppercase tracking-widest">
              Curated Menu
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-deep-charcoal text-balance">
              Our Signature Services
            </h2>
          </div>
          <p className="font-body text-body-md text-taupe-readable max-w-md text-pretty">
            Thoughtfully tailored treatments crafted to restore, illuminate, and refine your
            natural elegance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group bg-surface-card border border-outline-gold/50 rounded-md overflow-hidden flex flex-col h-full transition-colors duration-surface-enter ease-surface-enter hover:border-champagne-gold shadow-sm"
            >
              <div className="aspect-[4/3] bg-warm-beige overflow-hidden">
                <ResilientImage
                  src={service.image}
                  alt={service.alt}
                  fallbackLabel={service.name}
                  className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
                />
              </div>
              <div className="p-gutter-lg flex flex-col flex-1 justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-sm">
                  <header className="flex flex-col gap-1">
                    <span className="font-mono text-mono-md text-primary-deep tabular-nums">
                      {service.price}
                    </span>
                    <h3 className="font-title text-title-lg text-deep-charcoal">
                      {service.name}
                    </h3>
                  </header>
                  <p className="font-body text-body-md text-taupe-readable text-pretty">
                    {service.description}
                  </p>
                </div>
                <footer className="pt-gutter-sm border-t border-outline/40">
                  <button
                    type="button"
                    onClick={() => onBookService(service.name)}
                    className="inline-flex items-center gap-2 text-label-lg font-label uppercase tracking-widest text-deep-charcoal hover:text-primary-deep transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold rounded-sm py-1 whitespace-nowrap"
                  >
                    <span>Book Now</span>
                    <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
