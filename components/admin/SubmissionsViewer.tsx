'use client';

import { useState } from 'react';
import type { ContactSubmission } from '@/lib/database.types';
import { sanitizeText } from '@/lib/sanitize';
import { Mail, Phone, MessageSquare, Calendar } from 'lucide-react';

interface SubmissionsViewerProps {
  submissions: ContactSubmission[];
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export default function SubmissionsViewer({ submissions }: SubmissionsViewerProps) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Contact Submissions</h2>
        <p className="text-sm text-gray-500 mt-1">
          {submissions.length} submission{submissions.length !== 1 ? 's' : ''} received.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        {submissions.length === 0 ? (
          <div className="px-6 py-10 text-center text-sm text-gray-400">
            No contact submissions yet.
          </div>
        ) : (
          <ul className="divide-y divide-gray-50">
            {submissions.map((sub) => (
              <li key={sub.id} className="px-6 py-5">
                <div
                  className="flex items-start justify-between gap-4 cursor-pointer"
                  onClick={() => setExpanded(expanded === sub.id ? null : sub.id)}
                >
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm text-gray-900">
                      {sanitizeText(sub.name)}
                    </div>
                    <div className="flex items-center gap-3 mt-1 flex-wrap">
                      <span className="flex items-center gap-1 text-xs text-gray-500">
                        <Mail size={12} />
                        {sanitizeText(sub.email)}
                      </span>
                      {sub.phone && (
                        <span className="flex items-center gap-1 text-xs text-gray-500">
                          <Phone size={12} />
                          {sanitizeText(sub.phone)}
                        </span>
                      )}
                      <span className="flex items-center gap-1 text-xs text-gray-400">
                        <Calendar size={12} />
                        {formatDate(sub.created_at)}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs text-red-500 font-medium flex-shrink-0">
                    {expanded === sub.id ? 'Collapse' : 'View'}
                  </span>
                </div>

                {expanded === sub.id && (
                  <div className="mt-4 bg-gray-50 rounded-lg p-4">
                    <div className="flex items-start gap-2 text-sm text-gray-700">
                      <MessageSquare size={15} className="text-gray-400 mt-0.5 flex-shrink-0" />
                      <p className="leading-relaxed">{sanitizeText(sub.message)}</p>
                    </div>
                    <div className="mt-3 flex gap-3">
                      <a
                        href={`mailto:${sub.email}`}
                        className="text-xs bg-red-600 text-white font-semibold px-4 py-1.5 rounded-md hover:bg-red-700 transition-colors"
                      >
                        Reply via Email
                      </a>
                      {sub.phone && (
                        <a
                          href={`tel:${sub.phone}`}
                          className="text-xs border border-gray-200 text-gray-700 font-semibold px-4 py-1.5 rounded-md hover:bg-gray-50 transition-colors"
                        >
                          Call Back
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
