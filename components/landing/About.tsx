import { CheckCircle2 } from 'lucide-react';

interface AboutProps {
  content: Record<string, string>;
}

const HIGHLIGHTS = [
  'Certified roofing contractors',
  'Full liability & workers comp insurance',
  'Written warranty on all work',
  'Honest, upfront pricing',
  'Local Cleveland family business',
  'Emergency repair services available',
];

export default function About({ content }: AboutProps) {
  const headline = content['headline'] ?? 'Family-Owned. Community-Trusted.';
  const body =
    content['body'] ??
    "For over three decades, our family has protected Cleveland homes from the region's toughest weather. We combine old-world craftsmanship with modern materials to deliver roofing that lasts.";
  const imageUrl =
    content['image_url'] ?? 'https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg';

  return (
    <section id="about" className="py-24 bg-white" aria-labelledby="about-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/3]">
              <img
                src={imageUrl}
                alt="Tri-State Roofing team at work"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-5 -right-4 bg-red-600 text-white rounded-xl px-6 py-4 shadow-xl">
              <div className="text-3xl font-extrabold">35+</div>
              <div className="text-xs font-medium text-red-200 mt-0.5">Years in Business</div>
            </div>
          </div>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <span className="text-red-600 font-semibold text-sm uppercase tracking-widest">About Us</span>
            <h2
              id="about-heading"
              className="mt-3 text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-snug"
            >
              {headline}
            </h2>
            <p className="mt-5 text-gray-600 leading-relaxed text-base">{body}</p>

            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-gray-700">
                  <CheckCircle2 size={17} className="text-red-500 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="mt-10 inline-block bg-red-600 hover:bg-red-700 text-white font-bold px-7 py-3.5 rounded-lg transition-colors shadow-sm"
            >
              Get Your Free Quote
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
