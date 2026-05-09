'use client';

import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import Link from 'next/link';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'News', href: '#news' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-red-600 rounded-sm flex items-center justify-center shadow">
              <span className="text-white font-black text-sm leading-none">TSR</span>
            </div>
            <div className="flex flex-col leading-tight">
              <span className={`font-bold text-sm transition-colors ${scrolled ? 'text-gray-900' : 'text-white'}`}>
                Tri-State
              </span>
              <span className={`font-semibold text-xs transition-colors ${scrolled ? 'text-red-600' : 'text-red-300'}`}>
                Roofing
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-red-500 ${
                  scrolled ? 'text-gray-700' : 'text-white/90'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:9375271907"
              className="flex items-center gap-2 text-sm font-semibold text-red-600 hover:text-red-700 transition-colors"
            >
              <Phone size={15} />
              (937) 527-1907
            </a>
            <a
              href="#contact"
              className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-5 py-2.5 rounded-md transition-colors shadow-sm"
            >
              Free Estimate
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden p-2 rounded-md transition-colors ${
              scrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'
            }`}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-gray-700 hover:text-red-600 font-medium py-2.5 px-3 rounded-md hover:bg-red-50 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:9375271907"
              className="flex items-center gap-2 text-red-600 font-semibold py-2.5 px-3 mt-1"
            >
              <Phone size={15} />
              (937) 527-1907
            </a>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="bg-red-600 text-white text-center font-semibold py-3 px-5 rounded-md mt-2 hover:bg-red-700 transition-colors"
            >
              Get a Free Estimate
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
