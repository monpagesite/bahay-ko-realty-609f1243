import React, { useEffect, useRef } from 'react';
import { Check } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const HeroSection: React.FC = () => {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = contentRef.current?.querySelectorAll('.hero-animate');
    elements?.forEach((el, index) => {
      setTimeout(() => {
        el.classList.add('animate-in');
      }, index * 150);
    });
  }, []);

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative bg-gradient-to-br from-white via-surface to-white py-20 md:py-32 overflow-hidden">
      {/* Decorative Element */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-full opacity-5 pointer-events-none hidden lg:block">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-primary rounded-[40px] rotate-12 transform"></div>
        <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-accent rounded-[30px] -rotate-6 transform"></div>
        <div className="absolute bottom-1/4 right-1/2 w-56 h-56 bg-primary rounded-[35px] rotate-45 transform"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid md:grid-cols-5 gap-12 items-center">
          {/* Left Content Column */}
          <div ref={contentRef} className="md:col-span-3">
            {/* Badge */}
            <div className="hero-animate opacity-0 translate-y-10 transition-all duration-800 ease-out">
              <span className="inline-block text-sm uppercase tracking-wide text-accent bg-accent/10 px-4 py-1.5 rounded-full mb-6">
                {siteContent.hero.badge}
              </span>
            </div>

            {/* Headline */}
            <h1 className="hero-animate opacity-0 translate-y-10 transition-all duration-800 ease-out font-serif text-5xl md:text-7xl font-bold leading-[1.1] text-primary mb-6 tracking-tight">
              {siteContent.hero.headline.before}{' '}
              <span className="italic text-accent">
                {siteContent.hero.headline.emphasis}
              </span>{' '}
              {siteContent.hero.headline.after}
            </h1>

            {/* Subtext */}
            <p className="hero-animate opacity-0 translate-y-10 transition-all duration-800 ease-out text-lg md:text-xl text-text-muted max-w-xl leading-relaxed mb-10">
              {siteContent.hero.subtext}
            </p>

            {/* CTA Row */}
            <div className="hero-animate opacity-0 translate-y-10 transition-all duration-800 ease-out flex flex-col sm:flex-row gap-4 mb-8">
              <button
                onClick={scrollToContact}
                className="bg-accent text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-opacity-90 hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
              >
                {siteContent.hero.primaryCTA}
              </button>
              <a
                href={`tel:${siteContent.header.phone}`}
                className="border-2 border-primary text-primary px-8 py-4 rounded-full text-lg font-medium hover:bg-primary hover:text-white transition-all duration-300 text-center"
              >
                {siteContent.hero.secondaryCTA}
              </a>
            </div>

            {/* Trust Badge */}
            <div className="hero-animate opacity-0 translate-y-10 transition-all duration-800 ease-out flex items-center gap-2 text-sm text-text-muted">
              <div className="flex items-center justify-center w-6 h-6 rounded-full bg-success/10">
                <Check size={14} className="text-success" />
              </div>
              <span>{siteContent.hero.trustBadge}</span>
            </div>
          </div>

          {/* Right Decorative Column */}
          <div className="hidden md:block md:col-span-2"></div>
        </div>
      </div>

      <style>{`
        .animate-in {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </section>
  );
};
