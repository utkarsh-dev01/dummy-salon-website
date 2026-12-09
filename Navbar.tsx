import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../data/salonData';

interface NavbarProps {
  activeSection: string;
  onNavigate?: (id: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate?.(id);
  };

  return (
    <header
      id="main-navbar"
      className={`sticky top-0 z-50 w-full bg-pure-white/95 backdrop-blur-sm border-b transition-colors duration-state-change ${
        scrolled ? 'shadow-sm border-outline-gold/50' : 'border-outline/40'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between gap-gutter-md">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-gutter-sm group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold rounded-sm shrink-0"
        >
          <span className="w-8 h-8 rounded-full border border-metallic-gold flex items-center justify-center bg-soft-ivory shrink-0">
            <span className="material-symbols-outlined text-primary-deep text-title-sm" aria-hidden="true">
              spa
            </span>
          </span>
          <div className="flex flex-col">
            <span className="font-display text-title-lg text-deep-charcoal tracking-wide whitespace-nowrap">
              Maison Dorée
            </span>
            <span className="font-label text-label-sm text-primary-deep uppercase tracking-widest whitespace-nowrap">
              Paris · Beverly Hills
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-gutter-lg">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => handleLinkClick(link.id)}
                className={`font-body text-body-md transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-primary-deep font-medium'
                    : 'text-deep-charcoal hover:text-primary-deep'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop Book CTA & Mobile Menu Toggle */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href="#booking"
            onClick={() => handleLinkClick('booking')}
            className="hidden sm:inline-flex items-center justify-center px-6 py-3.5 rounded-sm gold-gradient-accent text-deep-charcoal hover:opacity-90 transition-opacity duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold focus-visible:ring-offset-2 uppercase tracking-widest whitespace-nowrap shrink-0"
          >
            <span className="font-label text-label-lg">Book Appointment</span>
          </a>

          <button
            id="mobile-menu-toggle"
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-pure-white border border-outline-gold text-deep-charcoal hover:bg-champagne-gold transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="xl:hidden bg-pure-white border-t border-outline/40 px-6 py-6"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-gutter-md">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => handleLinkClick(link.id)}
                className={`font-body text-body-lg py-1 border-b border-outline/20 transition-colors ${
                  activeSection === link.id
                    ? 'text-primary-deep font-medium'
                    : 'text-deep-charcoal hover:text-primary-deep'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#booking"
              onClick={() => handleLinkClick('booking')}
              className="mt-2 inline-flex items-center justify-center px-6 py-3.5 rounded-sm gold-gradient-accent text-deep-charcoal uppercase tracking-widest whitespace-nowrap"
            >
              <span className="font-label text-label-lg">Book Appointment</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
