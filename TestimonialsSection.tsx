import { useState } from 'react';
import { TESTIMONIALS } from '../data/salonData';

export function TestimonialsSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const showSlide = (index: number) => {
    setCurrentSlide((index + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const activeTestimonial = TESTIMONIALS[currentSlide];

  return (
    <section id="reviews" className="bg-surface-alt py-20 lg:py-24 reveal-section">
      <div className="max-w-4xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col items-center text-center gap-gutter-sm mb-10">
          <span className="font-label text-label-lg text-primary-deep uppercase tracking-widest">
            Client Reflections
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-deep-charcoal text-balance">
            Words from Our Guests
          </h2>
        </div>

        <section
          id="testimonial-carousel"
          aria-label="Client Testimonials"
          aria-roledescription="carousel"
          className="bg-surface-card border border-outline-gold/60 rounded-md p-8 lg:p-12 flex flex-col gap-gutter-lg shadow-sm"
        >
          <div aria-live="polite" className="min-h-40 flex items-center min-w-0">
            <div
              role="group"
              aria-roledescription="slide"
              aria-label={`${currentSlide + 1} of ${TESTIMONIALS.length}`}
              className="flex flex-col gap-gutter-md min-w-0 w-full"
            >
              <div
                className="flex items-center gap-1 text-champagne-gold"
                aria-label={`${activeTestimonial.rating} out of 5 stars`}
              >
                {Array.from({ length: activeTestimonial.rating }).map((_, idx) => (
                  <span
                    key={idx}
                    className="material-symbols-outlined text-title-lg"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    star
                  </span>
                ))}
              </div>
              <blockquote className="font-display text-headline-md text-deep-charcoal italic text-pretty">
                &ldquo;{activeTestimonial.quote}&rdquo;
              </blockquote>
              <div className="flex items-center gap-gutter-sm">
                <span className="w-6 h-px bg-champagne-gold" aria-hidden="true" />
                <span className="font-label text-label-lg text-primary-deep uppercase tracking-widest">
                  {activeTestimonial.author} · {activeTestimonial.context}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-gutter-md border-t border-outline/40">
            <div role="group" aria-label="Slide controls" className="flex items-center gap-gutter-sm">
              {TESTIMONIALS.map((item, idx) => {
                const isActive = idx === currentSlide;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Slide ${idx + 1}`}
                    aria-current={isActive ? 'true' : 'false'}
                    onClick={() => showSlide(idx)}
                    className={`h-1.5 rounded-full transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold ${
                      isActive ? 'w-7 bg-champagne-gold' : 'w-2.5 bg-outline hover:bg-metallic-gold'
                    }`}
                  />
                );
              })}
            </div>
            <div className="flex items-center gap-gutter-sm">
              <button
                id="carousel-prev"
                type="button"
                aria-label="Previous slide"
                onClick={() => showSlide(currentSlide - 1)}
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline-gold text-deep-charcoal hover:bg-champagne-gold transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold"
              >
                <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                  arrow_back
                </span>
              </button>
              <button
                id="carousel-next"
                type="button"
                aria-label="Next slide"
                onClick={() => showSlide(currentSlide + 1)}
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-outline-gold text-deep-charcoal hover:bg-champagne-gold transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold"
              >
                <span className="material-symbols-outlined text-title-sm" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
