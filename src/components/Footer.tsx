import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const Footer: React.FC = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-primary text-white py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-2">
            <h3 className="font-serif text-3xl font-bold mb-4">
              {siteContent.header.logo}
            </h3>
            <p className="text-white/70 mb-6 leading-relaxed max-w-md">
              {siteContent.footer.tagline}
            </p>
            <p className="text-sm text-white/60 italic">
              {siteContent.footer.socialNote}
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {siteContent.footer.quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-white/70 hover:text-accent transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${siteContent.footer.phone}`}
                  className="flex items-center gap-2 text-white/70 hover:text-accent transition-colors duration-200"
                >
                  <Phone size={16} />
                  <span>{siteContent.footer.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteContent.footer.email}`}
                  className="flex items-center gap-2 text-white/70 hover:text-accent transition-colors duration-200"
                >
                  <Mail size={16} />
                  <span>{siteContent.footer.email}</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2 text-white/70">
                  <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{siteContent.footer.address}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-white/60">
              {siteContent.footer.copyright}
            </p>
            <div className="flex gap-6">
              {siteContent.footer.legalLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className="text-sm text-white/60 hover:text-accent transition-colors duration-200"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
