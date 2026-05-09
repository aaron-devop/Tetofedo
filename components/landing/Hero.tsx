'use client';

import { Shield, Clock, Star, ChevronDown } from 'lucide-react';
import type { SiteContent } from '@/lib/database.types';

interface HeroProps {
  content: Record<string, string>;
}

const TRUST_BADGES = [
  { icon: Shield, label: 'Licensed & Insured' },
  { icon: Clock, label: '35+ Years Experience' },
  { icon: Star, label: '500+ Roofs Repaired' },
];

export default function Hero({ content }: HeroProps) {
  const headline = content['headline'] ?? "Cleveland's Trusted Roofing Experts";
  const subheadline = content['subheadline'] ?? 'Serving Greater Cleveland & the Tri-State Area';
  const ctaPrimary = content['cta_primary'] ?? 'Get a Free Estimate';
  const ctaSecondary = content['cta_secondary'] ?? 'View Our Services';
  const imageUrl = content['image_url'] ?? 'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg';

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${imageUrl})` }}
        role="img"
        aria-label="Roofing work in progress"
      />
      {/* Dark gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900/75 via-gray-900/65 to-gray-900/80" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-red-600/90 text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm">
          <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
          Cleveland, OH — Serving the Tri-State Area
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-6">
          {headline}
        </h1>

        <p className="text-lg sm:text-xl text-white/85 max-w-2xl mx-auto mb-10 leading-relaxed">
          {subheadline}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <a
            href="#contact"
            className="w-full sm:w-auto bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-bold px-8 py-4 rounded-lg text-base transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            {ctaPrimary}
          </a>
          <a
            href="#services"
            className="w-full sm:w-auto border-2 border-white/70 hover:border-white text-white hover:bg-white/10 font-semibold px-8 py-4 rounded-lg text-base transition-all"
          >
            {ctaSecondary}
          </a>
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
          {TRUST_BADGES.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-white/80">
              <Icon size={17} className="text-red-400 flex-shrink-0" />
              <span className="text-sm font-medium">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#services"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 hover:text-white/80 transition-colors animate-bounce"
        aria-label="Scroll to services"
      >
        <ChevronDown size={28} />
      </a>
    </section>
  );
}
