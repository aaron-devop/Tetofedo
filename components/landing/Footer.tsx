import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 bg-red-600 rounded-sm flex items-center justify-center">
                <span className="text-white font-black text-sm leading-none">TSR</span>
              </div>
              <div>
                <div className="text-white font-bold text-sm">Tri-State Roofing</div>
                <div className="text-red-400 text-xs font-semibold">Slate &amp; Tile</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Family-owned roofing specialists serving Cleveland and the Tri-State area since 1989. Quality
              craftsmanship you can count on.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-5">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              {[
                ['Services', '#services'],
                ['About Us', '#about'],
                ['News', '#news'],
                ['Contact', '#contact'],
              ].map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="text-gray-400 hover:text-white transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-5">Contact</h3>
            <ul className="space-y-4 text-sm">
              <li>
                <a href="tel:9375271907" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                  <Phone size={15} className="text-red-500 flex-shrink-0" />
                  (937) 527-1907
                </a>
              </li>
              <li>
                <a href="mailto:info@tristateslateandtile.com" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                  <Mail size={15} className="text-red-500 flex-shrink-0" />
                  info@tristateslateandtile.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <MapPin size={15} className="text-red-500 flex-shrink-0" />
                Cleveland, OH &amp; Tri-State Area
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>&copy; {currentYear} Tri-State Slate &amp; Tile Roofing. All rights reserved.</p>
          <p>Licensed &amp; Insured · Cleveland, Ohio</p>
        </div>
      </div>
    </footer>
  );
}
