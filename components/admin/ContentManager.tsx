'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { sanitizeText } from '@/lib/sanitize';
import type { SiteContent } from '@/lib/database.types';
import { Save, CheckCircle2, AlertCircle, Edit2 } from 'lucide-react';

interface ContentManagerProps {
  items: SiteContent[];
}

const SECTION_LABELS: Record<string, string> = {
  hero: 'Hero Section',
  services: 'Services Section',
  about: 'About Section',
};

const KEY_LABELS: Record<string, string> = {
  headline: 'Main Headline',
  subheadline: 'Sub-Headline',
  cta_primary: 'Primary Button Text',
  cta_secondary: 'Secondary Button Text',
  image_url: 'Background Image URL',
  section_title: 'Section Title',
  section_subtitle: 'Section Subtitle',
  body: 'Body Text',
};

type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';

export default function ContentManager({ items }: ContentManagerProps) {
  // Build a map of id -> current value for efficient editing
  const [values, setValues] = useState<Record<string, string>>(
    Object.fromEntries(items.map((i) => [i.id, i.value]))
  );
  const [saveStatus, setSaveStatus] = useState<Record<string, SaveStatus>>({});

  // Group items by section for display
  const grouped = items.reduce<Record<string, SiteContent[]>>((acc, item) => {
    (acc[item.section] ??= []).push(item);
    return acc;
  }, {});

  async function handleSave(item: SiteContent) {
    const newValue = sanitizeText(values[item.id] ?? '');
    setSaveStatus((prev) => ({ ...prev, [item.id]: 'saving' }));
    try {
      const { error } = await (supabase.from('site_content') as any)
        .update({ value: newValue, updated_at: new Date().toISOString() })
        .eq('id', item.id);
      if (error) throw error;
      setSaveStatus((prev) => ({ ...prev, [item.id]: 'saved' }));
      // Reset status after a short delay
      setTimeout(() => setSaveStatus((prev) => ({ ...prev, [item.id]: 'idle' })), 2000);
    } catch {
      setSaveStatus((prev) => ({ ...prev, [item.id]: 'error' }));
    }
  }

  return (
    <div className="space-y-10">
      <div>
        <h2 className="text-xl font-bold text-gray-900">Site Content</h2>
        <p className="text-sm text-gray-500 mt-1">Edit text and images displayed on the public landing page.</p>
      </div>

      {Object.entries(grouped).map(([section, sectionItems]) => (
        <div key={section} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-100 flex items-center gap-2">
            <Edit2 size={15} className="text-red-500" />
            <h3 className="font-semibold text-gray-800 text-sm">
              {SECTION_LABELS[section] ?? section}
            </h3>
          </div>

          <div className="divide-y divide-gray-50">
            {sectionItems.map((item) => {
              const isUrl = item.key.includes('url');
              const isLong = item.key === 'body' || item.key === 'subheadline';
              const status = saveStatus[item.id] ?? 'idle';

              return (
                <div key={item.id} className="px-6 py-5">
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">
                    {KEY_LABELS[item.key] ?? item.key}
                  </label>

                  {isLong ? (
                    <textarea
                      value={values[item.id] ?? ''}
                      onChange={(e) => setValues((prev) => ({ ...prev, [item.id]: e.target.value }))}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-red-400 transition-colors resize-none"
                    />
                  ) : (
                    <input
                      type={isUrl ? 'url' : 'text'}
                      value={values[item.id] ?? ''}
                      onChange={(e) => setValues((prev) => ({ ...prev, [item.id]: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-red-400 transition-colors"
                    />
                  )}

                  {isUrl && values[item.id] && (
                    <div className="mt-2 rounded-lg overflow-hidden border border-gray-100 h-28">
                      <img
                        src={values[item.id]}
                        alt="Preview"
                        className="w-full h-full object-cover"
                        onError={(e) => ((e.target as HTMLImageElement).style.display = 'none')}
                      />
                    </div>
                  )}

                  <div className="mt-3 flex items-center gap-3">
                    <button
                      onClick={() => handleSave(item)}
                      disabled={status === 'saving'}
                      className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white text-xs font-semibold px-4 py-1.5 rounded-md transition-colors"
                    >
                      <Save size={13} />
                      {status === 'saving' ? 'Saving...' : 'Save'}
                    </button>

                    {status === 'saved' && (
                      <span className="flex items-center gap-1 text-xs text-green-600 font-medium">
                        <CheckCircle2 size={13} /> Saved
                      </span>
                    )}
                    {status === 'error' && (
                      <span className="flex items-center gap-1 text-xs text-red-600 font-medium">
                        <AlertCircle size={13} /> Error saving
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
