import { Calendar, ArrowRight } from 'lucide-react';
import type { Announcement } from '@/lib/database.types';
import { sanitizeText } from '@/lib/sanitize';

interface NewsProps {
  announcements: Announcement[];
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function News({ announcements }: NewsProps) {
  if (announcements.length === 0) return null;

  return (
    <section id="news" className="py-24 bg-gray-50" aria-labelledby="news-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-red-600 font-semibold text-sm uppercase tracking-widest">Latest Updates</span>
          <h2
            id="news-heading"
            className="mt-3 text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight"
          >
            News & Announcements
          </h2>
          <p className="mt-4 text-gray-500 max-w-xl mx-auto">
            Stay up to date with our latest offers, service expansions, and community news.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {announcements.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow group"
            >
              {/* Card header accent */}
              <div className="h-1.5 bg-red-600" />
              <div className="p-7">
                <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-4">
                  <Calendar size={13} />
                  <time dateTime={item.created_at}>{formatDate(item.created_at)}</time>
                </div>
                {/* sanitizeText strips any HTML that might have been stored via admin panel */}
                <h3 className="text-lg font-bold text-gray-900 mb-3 leading-snug">
                  {sanitizeText(item.title)}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed line-clamp-4">
                  {sanitizeText(item.body)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
