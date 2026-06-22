import React, { useEffect, useRef } from 'react';
import { Star, TrendingUp, Award } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const MeetAgents: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.agent-card');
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
      id="agents"
      ref={sectionRef}
      className="bg-white py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-wide text-accent mb-3">
            {siteContent.agents.overline}
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">
            {siteContent.agents.headline}
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            {siteContent.agents.subtext}
          </p>
        </div>

        {/* Agent Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {siteContent.agents.team.map((agent) => (
            <div
              key={agent.id}
              className="agent-card opacity-0 translate-y-8 transition-all duration-600 bg-surface border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 cursor-pointer group"
            >
              {/* Agent Photo */}
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={agent.imageUrl}
                  alt={agent.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-primary mb-1 group-hover:text-accent transition-colors duration-200">
                  {agent.name}
                </h3>
                <p className="text-sm font-medium text-accent mb-4">
                  {agent.title}
                </p>

                {/* Stats */}
                <div className="space-y-2.5 text-sm text-text-muted">
                  <div className="flex items-start gap-2">
                    <Award size={16} className="mt-0.5 flex-shrink-0 text-accent" />
                    <span>{agent.experience}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <TrendingUp size={16} className="mt-0.5 flex-shrink-0 text-accent" />
                    <span>{agent.sales}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Star size={16} className="mt-0.5 flex-shrink-0 text-accent" />
                    <span>{agent.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .agent-card.reveal {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
};
