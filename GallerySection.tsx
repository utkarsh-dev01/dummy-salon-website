import { useEffect, useState } from 'react';
import { GALLERY_ITEMS } from '../data/salonData';
import { ResilientImage } from './ResilientImage';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  const activeItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section id="gallery" className="bg-surface-alt py-20 lg:py-24 reveal-section">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col items-center text-center gap-gutter-sm mb-12">
          <span className="font-label text-label-lg text-primary-deep uppercase tracking-widest">
            Portfolio
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-deep-charcoal text-balance">
            Editorial Gallery
          </h2>
          <p className="font-body text-body-md text-taupe-readable max-w-xl text-pretty">
            Inside our sunlit suites and recent signature transformations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {GALLERY_ITEMS.map((item, idx) => (
            <figure
              key={item.id}
              className="group relative rounded-md overflow-hidden border border-outline-gold/50 bg-pure-white aspect-[4/3]"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`Inspect ${item.title} in gallery`}
                className="block w-full h-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold"
              >
                <ResilientImage
                  src={item.image}
                  alt={item.alt}
                  fallbackLabel={item.title}
                  className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 px-5 py-3.5 bg-deep-charcoal/90 flex items-center justify-between gap-3">
                  <span className="font-label text-label-lg text-soft-ivory uppercase tracking-widest">
                    {item.title}
                  </span>
                  <span
                    className="material-symbols-outlined text-champagne-gold text-title-sm opacity-0 group-hover:opacity-100 transition-opacity duration-state-change"
                    aria-hidden="true"
                  >
                    open_in_full
                  </span>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 bg-deep-charcoal/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-pure-white border border-outline-gold rounded-md overflow-hidden shadow-xl"
          >
            <div className="aspect-[4/3] bg-warm-beige">
              <ResilientImage
                src={activeItem.image}
                alt={activeItem.alt}
                fallbackLabel={activeItem.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="px-6 py-4 bg-pure-white border-t border-outline/40 flex items-center justify-between gap-4">
              <div>
                <p className="font-label text-label-sm text-primary-deep uppercase tracking-widest">
                  {activeItem.category}
                </p>
                <h3 className="font-display text-title-lg text-deep-charcoal">
                  {activeItem.title}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous gallery item"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                    )
                  }
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-gold text-deep-charcoal hover:bg-champagne-gold transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                    arrow_back
                  </span>
                </button>
                <button
                  type="button"
                  aria-label="Next gallery item"
                  onClick={() =>
                    setSelectedIndex((selectedIndex + 1) % GALLERY_ITEMS.length)
                  }
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-gold text-deep-charcoal hover:bg-champagne-gold transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
                <button
                  type="button"
                  aria-label="Close gallery view"
                  onClick={() => setSelectedIndex(null)}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-deep-charcoal text-soft-ivory hover:bg-champagne-gold hover:text-deep-charcoal transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
