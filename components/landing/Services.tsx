import { Zap, Wrench, Layers, Droplets } from 'lucide-react';

interface ServicesProps {
  content: Record<string, string>;
}

const SERVICES = [
  {
    icon: Zap,
    title: 'Fast Service',
    description:
      'We understand that a damaged roof is an emergency. Our rapid-response team is on-site quickly to assess and begin repairs, minimizing damage to your home.',
    color: 'bg-amber-50 text-amber-600',
    border: 'border-amber-200',
  },
  {
    icon: Wrench,
    title: 'Minor Repairs',
    description:
      'From missing shingles to flashing issues, no job is too small. We fix minor problems before they become major — saving you money and protecting your investment.',
    color: 'bg-blue-50 text-blue-600',
    border: 'border-blue-200',
  },
  {
    icon: Layers,
    title: 'Comprehensive Maintenance',
    description:
      'Full-service repair and maintenance for all roof types: asphalt shingles, tile, slate, flat roofs, and metal. We keep every roof in peak condition year-round.',
    color: 'bg-green-50 text-green-600',
    border: 'border-green-200',
  },
  {
    icon: Droplets,
    title: 'Guaranteed Leak Resolution',
    description:
      'We find the source and fix it for good — guaranteed. Our leak detection process is thorough, and we stand behind every repair with a written workmanship warranty.',
    color: 'bg-red-50 text-red-600',
    border: 'border-red-200',
  },
];

export default function Services({ content }: ServicesProps) {
  const title = content['section_title'] ?? 'Our Services';
  const subtitle = content['section_subtitle'] ?? 'Professional roofing solutions backed by decades of experience';

  return (
    <section id="services" className="py-24 bg-gray-50" aria-labelledby="services-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-red-600 font-semibold text-sm uppercase tracking-widest">What We Do</span>
          <h2
            id="services-heading"
            className="mt-3 text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight"
          >
            {title}
          </h2>
          <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">{subtitle}</p>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map(({ icon: Icon, title, description, color, border }) => (
            <article
              key={title}
              className={`bg-white rounded-xl p-7 shadow-sm border ${border} hover:shadow-md transition-shadow group`}
            >
              <div className={`w-12 h-12 rounded-lg ${color} flex items-center justify-center mb-5 group-hover:scale-105 transition-transform`}>
                <Icon size={22} strokeWidth={2} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
            </article>
          ))}
        </div>

        {/* Bottom CTA strip */}
        <div className="mt-16 bg-red-600 rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-lg">
          <div className="text-center sm:text-left">
            <h3 className="text-white text-xl font-bold">Ready to protect your roof?</h3>
            <p className="text-red-100 mt-1 text-sm">We offer free, no-obligation estimates for all jobs.</p>
          </div>
          <a
            href="#contact"
            className="flex-shrink-0 bg-white text-red-600 hover:bg-red-50 font-bold px-7 py-3 rounded-lg transition-colors shadow-sm"
          >
            Request a Free Estimate
          </a>
        </div>
      </div>
    </section>
  );
}
