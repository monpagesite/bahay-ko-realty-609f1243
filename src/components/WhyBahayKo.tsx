import React, { useEffect, useRef } from 'react';
import { Shield, FileText, Home } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  Shield,
  FileText,
  Home,
};

export const WhyBahayKo: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.why-card');
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add('reveal');
              }, index * 150);
            });
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="why"
      ref={sectionRef}
      className="bg-surface py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-wide text-accent mb-3">
            {siteContent.why.overline}
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">
            {siteContent.why.headline}
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            {siteContent.why.subtext}
          </p>
        </div>

        {/* Points Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mt-12">
          {siteContent.why.points.map((point) => {
            const IconComponent = iconMap[point.icon as keyof typeof iconMap];
            return (
              <div
                key={point.id}
                className="why-card opacity-0 translate-y-8 transition-all duration-600 text-center md:text-left"
              >
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent/10 text-accent mb-6">
                  <IconComponent size={32} />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-semibold text-primary mb-3">
                  {point.title}
                </h3>

                {/* Description */}
                <p className="text-base text-text-muted leading-relaxed">
                  {point.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .why-card.reveal {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
};
