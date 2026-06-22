import React, { useEffect, useRef } from 'react';
import { MapPin, Bed, Bath, Maximize } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const FeaturedListings: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.property-card');
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add('reveal');
              }, index * 100);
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
      id="listings"
      ref={sectionRef}
      className="bg-white py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-wide text-accent mb-3">
            {siteContent.listings.overline}
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">
            {siteContent.listings.headline}
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            {siteContent.listings.subtext}
          </p>
        </div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {siteContent.listings.properties.map((property) => (
            <div
              key={property.id}
              className="property-card opacity-0 translate-y-8 transition-all duration-600 bg-surface border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 cursor-pointer group"
            >
              {/* Image Area */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={property.imageUrl}
                  alt={property.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {property.badge && (
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-medium text-primary">
                    {property.badge}
                  </div>
                )}
              </div>

              {/* Content Area */}
              <div className="p-6">
                {/* Location */}
                <div className="flex items-center gap-1.5 text-sm text-text-muted mb-2">
                  <MapPin size={14} />
                  <span>{property.location}</span>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-semibold text-primary mb-2 group-hover:text-accent transition-colors duration-200">
                  {property.title}
                </h3>

                {/* Price */}
                <p className="text-3xl font-bold text-accent mb-4">
                  {property.price}
                </p>

                {/* Meta Row */}
                <div className="flex justify-between text-sm text-text-muted mb-4">
                  {property.beds > 0 && (
                    <div className="flex items-center gap-1.5">
                      <Bed size={16} />
                      <span>{property.beds} beds</span>
                    </div>
                  )}
                  {property.baths > 0 && (
                    <div className="flex items-center gap-1.5">
                      <Bath size={16} />
                      <span>{property.baths} baths</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1.5">
                    <Maximize size={16} />
                    <span>{property.area}</span>
                  </div>
                </div>

                {/* CTA Link */}
                <button className="text-primary font-medium hover:text-accent transition-colors duration-200 inline-block">
                  View Details →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .property-card.reveal {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
};
