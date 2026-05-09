'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { sanitizeText } from '@/lib/sanitize';
import type { Announcement } from '@/lib/database.types';
import { Plus, Trash2, Eye, EyeOff, Save, CheckCircle2, AlertCircle } from 'lucide-react';

interface AnnouncementManagerProps {
  initialItems: Announcement[];
}

type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';

const EMPTY_FORM = { title: '', body: '' };

export default function AnnouncementManager({ initialItems }: AnnouncementManagerProps) {
  const [items, setItems] = useState<Announcement[]>(initialItems);
  const [newForm, setNewForm] = useState(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState<{ title?: string; body?: string }>({});
  const [addStatus, setAddStatus] = useState<SaveStatus>('idle');
  const [itemStatus, setItemStatus] = useState<Record<string, SaveStatus>>({});

  function validateForm() {
    const errs: { title?: string; body?: string } = {};
    if (!newForm.title.trim() || newForm.title.trim().length < 3) errs.title = 'Title must be at least 3 characters.';
    if (!newForm.body.trim() || newForm.body.trim().length < 10) errs.body = 'Body must be at least 10 characters.';
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!validateForm()) return;
    setAddStatus('saving');
    try {
      const payload = {
        title: sanitizeText(newForm.title),
        body: sanitizeText(newForm.body),
        published: true,
      };
      const { data, error } = await (supabase.from('announcements') as any)
        .insert(payload)
        .select()
        .single();
      if (error) throw error;
      setItems((prev) => [data, ...prev]);
      setNewForm(EMPTY_FORM);
      setAddStatus('saved');
      setTimeout(() => setAddStatus('idle'), 2000);
    } catch {
      setAddStatus('error');
    }
  }

  async function togglePublished(item: Announcement) {
    setItemStatus((prev) => ({ ...prev, [item.id]: 'saving' }));
    try {
      const { error } = await (supabase.from('announcements') as any)
        .update({ published: !item.published, updated_at: new Date().toISOString() })
        .eq('id', item.id);
      if (error) throw error;
      setItems((prev) => prev.map((a) => (a.id === item.id ? { ...a, published: !a.published } : a)));
      setItemStatus((prev) => ({ ...prev, [item.id]: 'saved' }));
      setTimeout(() => setItemStatus((prev) => ({ ...prev, [item.id]: 'idle' })), 1500);
    } catch {
      setItemStatus((prev) => ({ ...prev, [item.id]: 'error' }));
    }
  }

  async function handleDelete(id: string) {
    if (!window.confirm('Delete this announcement permanently?')) return;
    setItemStatus((prev) => ({ ...prev, [id]: 'saving' }));
    try {
      const { error } = await (supabase.from('announcements') as any).delete().eq('id', id);
      if (error) throw error;
      setItems((prev) => prev.filter((a) => a.id !== id));
    } catch {
      setItemStatus((prev) => ({ ...prev, [id]: 'error' }));
    }
  }

  function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }

  return (
    <div className="space-y-10">
      <div>
        <h2 className="text-xl font-bold text-gray-900">News &amp; Announcements</h2>
        <p className="text-sm text-gray-500 mt-1">Create and manage public-facing announcements.</p>
      </div>

      {/* Add new form */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <h3 className="font-semibold text-gray-800 text-sm mb-5 flex items-center gap-2">
          <Plus size={15} className="text-red-500" />
          New Announcement
        </h3>

        <form onSubmit={handleAdd} noValidate className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1.5">
              Title
            </label>
            <input
              type="text"
              value={newForm.title}
              onChange={(e) => {
                setNewForm((p) => ({ ...p, title: e.target.value }));
                if (formErrors.title) setFormErrors((p) => ({ ...p, title: undefined }));
              }}
              placeholder="e.g. Spring Specials Now Available"
              className={`w-full px-3 py-2.5 border rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 transition-colors ${
                formErrors.title
                  ? 'border-red-400 focus:ring-red-200'
                  : 'border-gray-200 focus:ring-red-100 focus:border-red-400'
              }`}
            />
            {formErrors.title && <p className="mt-1 text-xs text-red-600">{formErrors.title}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1.5">
              Body
            </label>
            <textarea
              value={newForm.body}
              onChange={(e) => {
                setNewForm((p) => ({ ...p, body: e.target.value }));
                if (formErrors.body) setFormErrors((p) => ({ ...p, body: undefined }));
              }}
              rows={3}
              placeholder="Write the announcement content here..."
              className={`w-full px-3 py-2.5 border rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 transition-colors resize-none ${
                formErrors.body
                  ? 'border-red-400 focus:ring-red-200'
                  : 'border-gray-200 focus:ring-red-100 focus:border-red-400'
              }`}
            />
            {formErrors.body && <p className="mt-1 text-xs text-red-600">{formErrors.body}</p>}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={addStatus === 'saving'}
              className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
            >
              <Save size={14} />
              {addStatus === 'saving' ? 'Publishing...' : 'Publish Announcement'}
            </button>
            {addStatus === 'saved' && (
              <span className="flex items-center gap-1 text-xs text-green-600 font-medium">
                <CheckCircle2 size={13} /> Published!
              </span>
            )}
            {addStatus === 'error' && (
              <span className="flex items-center gap-1 text-xs text-red-600 font-medium">
                <AlertCircle size={13} /> Error publishing
              </span>
            )}
          </div>
        </form>
      </div>

      {/* Existing announcements */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-100">
          <h3 className="font-semibold text-gray-800 text-sm">
            Existing Announcements ({items.length})
          </h3>
        </div>

        {items.length === 0 ? (
          <div className="px-6 py-10 text-center text-sm text-gray-400">
            No announcements yet. Add one above.
          </div>
        ) : (
          <ul className="divide-y divide-gray-50">
            {items.map((item) => {
              const status = itemStatus[item.id] ?? 'idle';
              return (
                <li key={item.id} className="px-6 py-5 flex items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-sm text-gray-900 truncate">
                        {sanitizeText(item.title)}
                      </span>
                      <span
                        className={`flex-shrink-0 text-xs font-semibold px-2 py-0.5 rounded-full ${
                          item.published
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-500'
                        }`}
                      >
                        {item.published ? 'Published' : 'Hidden'}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 line-clamp-2">{sanitizeText(item.body)}</p>
                    <p className="text-xs text-gray-400 mt-1">{formatDate(item.created_at)}</p>
                    {status === 'error' && (
                      <p className="text-xs text-red-600 mt-1">Error — please try again.</p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      onClick={() => togglePublished(item)}
                      disabled={status === 'saving'}
                      title={item.published ? 'Hide from public' : 'Show on public site'}
                      className="p-1.5 text-gray-400 hover:text-gray-700 transition-colors rounded disabled:opacity-50"
                    >
                      {item.published ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      disabled={status === 'saving'}
                      title="Delete announcement"
                      className="p-1.5 text-gray-400 hover:text-red-600 transition-colors rounded disabled:opacity-50"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
