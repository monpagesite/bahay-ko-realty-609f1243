import React, { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-border transition-shadow duration-300 ${
          scrolled ? 'shadow-md' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-[28px] font-serif font-bold text-primary hover:text-accent transition-colors duration-200"
          >
            {siteContent.header.logo}
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {siteContent.header.nav.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="text-[15px] font-medium text-text hover:text-accent transition-colors duration-200"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <a
            href={`tel:${siteContent.header.phone}`}
            className="hidden md:flex items-center gap-2 bg-accent text-white px-6 py-2.5 rounded-full hover:bg-opacity-90 transition-all duration-300 font-medium"
          >
            <Phone size={18} />
            {siteContent.header.phoneCTA}
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-primary"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white md:hidden">
          <div className="flex flex-col items-center justify-center h-full gap-8">
            {siteContent.header.nav.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="text-2xl font-medium text-text hover:text-accent transition-colors duration-200"
              >
                {link.label}
              </button>
            ))}
            <a
              href={`tel:${siteContent.header.phone}`}
              className="flex items-center gap-2 bg-accent text-white px-8 py-4 rounded-full hover:bg-opacity-90 transition-all duration-300 font-medium text-lg"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Phone size={20} />
              {siteContent.header.phoneCTA}
            </a>
          </div>
        </div>
      )}
    </>
  );
};
