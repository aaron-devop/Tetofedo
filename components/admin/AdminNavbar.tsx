'use client';

import { LogOut, ExternalLink } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface AdminNavbarProps {
  email: string;
}

export default function AdminNavbar({ email }: AdminNavbarProps) {
  async function handleSignOut() {
    await supabase.auth.signOut();
  }

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 bg-red-600 rounded flex items-center justify-center">
            <span className="text-white font-black text-xs">TSR</span>
          </div>
          <span className="font-bold text-gray-800 text-sm">Admin Panel</span>
          <span className="hidden sm:block text-gray-300 text-sm">·</span>
          <span className="hidden sm:block text-gray-500 text-xs">{email}</span>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-800 transition-colors"
          >
            <ExternalLink size={13} />
            View Site
          </a>
          <button
            onClick={handleSignOut}
            className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-red-600 transition-colors font-medium"
          >
            <LogOut size={13} />
            Sign Out
          </button>
        </div>
      </div>
    </header>
  );
}
