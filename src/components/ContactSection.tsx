import React, { useEffect, useRef } from 'react';
import { Phone, Clock, MapPin, Smartphone } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const ContactSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const content = entry.target.querySelector('.contact-content');
            if (content) {
              content.classList.add('reveal');
            }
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
      id="contact"
      ref={sectionRef}
      className="bg-surface py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-wide text-accent mb-3">
            {siteContent.contact.overline}
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">
            {siteContent.contact.headline}
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto">
            {siteContent.contact.subtext}
          </p>
        </div>

        {/* Contact Grid */}
        <div className="contact-content opacity-0 translate-y-8 transition-all duration-600 grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mt-12">
          {/* Left: Contact Info */}
          <div className="bg-white border border-border rounded-2xl p-8 space-y-8">
            {/* Office Hours */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <Clock size={24} className="text-accent" />
                </div>
                <h3 className="text-xl font-bold text-primary">
                  {siteContent.contact.office.title}
                </h3>
              </div>
              <p className="text-text mb-2">{siteContent.contact.office.schedule}</p>
              <p className="text-sm text-text-muted italic">
                {siteContent.contact.office.note}
              </p>
            </div>

            {/* Phone */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <Phone size={24} className="text-accent" />
                </div>
                <h3 className="text-xl font-bold text-primary">
                  {siteContent.contact.phone.title}
                </h3>
              </div>
              <a
                href={`tel:${siteContent.contact.phone.number}`}
                className="text-lg font-semibold text-accent hover:text-primary transition-colors duration-200 block mb-2"
              >
                {siteContent.contact.phone.number}
              </a>
              <a
                href={`tel:${siteContent.contact.phone.mobile}`}
                className="text-base text-text hover:text-accent transition-colors duration-200 flex items-center gap-2"
              >
                <Smartphone size={16} />
                {siteContent.contact.phone.mobile}
              </a>
            </div>

            {/* Address */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <MapPin size={24} className="text-accent" />
                </div>
                <h3 className="text-xl font-bold text-primary">
                  {siteContent.contact.address.title}
                </h3>
              </div>
              <address className="text-text not-italic leading-relaxed">
                {siteContent.contact.address.line1}
                <br />
                {siteContent.contact.address.line2}
                <br />
                {siteContent.contact.address.line3}
              </address>
            </div>
          </div>

          {/* Right: CTA Card */}
          <div className="bg-primary rounded-2xl p-8 md:p-10 flex flex-col justify-center text-white">
            <h3 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Simulan ang inyong journey ngayon
            </h3>
            <p className="text-lg text-white/80 mb-8 leading-relaxed">
              Walang pressure, walang commitment. Pag-usapan lang natin kung ano ang hanap ninyo at paano kami makakatulong.
            </p>
            <a
              href={`tel:${siteContent.contact.phone.number}`}
              className="bg-accent text-white px-8 py-4 rounded-full font-medium hover:bg-opacity-90 hover:shadow-xl transition-all duration-300 text-center text-lg inline-block"
            >
              {siteContent.contact.cta}
            </a>
            <p className="text-sm text-white/60 mt-6 italic">
              Average response time: less than 2 hours during office hours
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .contact-content.reveal {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </section>
  );
};
