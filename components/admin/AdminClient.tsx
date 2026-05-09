'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { User } from '@supabase/supabase-js';
import type { SiteContent, Announcement, ContactSubmission } from '@/lib/database.types';
import AdminLogin from './AdminLogin';
import AdminDashboard from './AdminDashboard';

export default function AdminClient() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [siteContent, setSiteContent] = useState<SiteContent[]>([]);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [submissions, setSubmissions] = useState<ContactSubmission[]>([]);
  const [dataError, setDataError] = useState<string | null>(null);

  useEffect(() => {
    // Check existing session on mount
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setLoading(false);
    });

    // Subscribe to auth state changes. Wrapping async work in a void IIFE to
    // avoid returning a Promise from the synchronous callback (which would
    // create a deadlock within Supabase's event processing).
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Fetch admin data once the user is authenticated
  useEffect(() => {
    if (!user) return;

    async function fetchAdminData() {
      setDataError(null);
      try {
        const [contentRes, annRes, subRes] = await Promise.all([
          supabase.from('site_content').select('*').order('section').order('key'),
          supabase.from('announcements').select('*').order('created_at', { ascending: false }),
          supabase.from('contact_submissions').select('*').order('created_at', { ascending: false }),
        ]);

        if (contentRes.error) throw contentRes.error;
        if (annRes.error) throw annRes.error;
        if (subRes.error) throw subRes.error;

        setSiteContent(contentRes.data ?? []);
        // Admin needs to see ALL announcements (including unpublished), so we
        // query without a published filter — the RLS for authenticated users
        // allows this.
        setAnnouncements(annRes.data ?? []);
        setSubmissions(subRes.data ?? []);
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : 'Failed to load data.';
        setDataError(msg);
      }
    }

    fetchAdminData();
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) return <AdminLogin />;

  if (dataError) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center text-center px-4">
        <div>
          <p className="text-red-600 font-semibold">Failed to load admin data.</p>
          <p className="text-gray-500 text-sm mt-1">{dataError}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 text-sm text-red-600 hover:underline"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <AdminDashboard
      email={user.email ?? ''}
      siteContent={siteContent}
      announcements={announcements}
      submissions={submissions}
    />
  );
}
