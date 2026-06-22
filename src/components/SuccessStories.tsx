import React, { useEffect, useRef } from 'react';
import { Quote } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const SuccessStories: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.story-card');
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
      id="stories"
      ref={sectionRef}
      className="bg-surface py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-wide text-accent mb-3">
            {siteContent.stories.overline}
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">
            {siteContent.stories.headline}
          </h2>
        </div>

        {/* Testimonial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
          {siteContent.stories.testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="story-card opacity-0 translate-y-8 transition-all duration-600 bg-white border border-border rounded-2xl p-8 md:p-10 hover:shadow-xl transition-shadow duration-300"
            >
              {/* Quote Icon */}
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 text-accent mb-6">
                <Quote size={24} />
              </div>

              {/* Quote Text */}
              <blockquote className="text-lg text-text leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </blockquote>

              {/* Client Info */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.imageUrl}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-primary text-lg">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-text-muted">
                    {testimonial.location}
                  </p>
                  <p className="text-xs text-accent font-medium mt-0.5">
                    {testimonial.propertyType}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .story-card.reveal {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
};
