'use client';

import { useState } from 'react';
import { LayoutDashboard, Megaphone, Inbox } from 'lucide-react';
import AdminNavbar from './AdminNavbar';
import ContentManager from './ContentManager';
import AnnouncementManager from './AnnouncementManager';
import SubmissionsViewer from './SubmissionsViewer';
import type { SiteContent, Announcement, ContactSubmission } from '@/lib/database.types';

type Tab = 'content' | 'announcements' | 'submissions';

const TABS: { id: Tab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'content', label: 'Site Content', icon: LayoutDashboard },
  { id: 'announcements', label: 'Announcements', icon: Megaphone },
  { id: 'submissions', label: 'Contact Submissions', icon: Inbox },
];

interface AdminDashboardProps {
  email: string;
  siteContent: SiteContent[];
  announcements: Announcement[];
  submissions: ContactSubmission[];
}

export default function AdminDashboard({
  email,
  siteContent,
  announcements,
  submissions,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<Tab>('content');

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminNavbar email={email} />

      {/* Tab bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex gap-1" aria-label="Admin sections">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2 px-4 py-3.5 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === id
                    ? 'border-red-600 text-red-600'
                    : 'border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300'
                }`}
              >
                <Icon size={15} />
                <span className="hidden sm:block">{label}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Tab content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {activeTab === 'content' && <ContentManager items={siteContent} />}
        {activeTab === 'announcements' && <AnnouncementManager initialItems={announcements} />}
        {activeTab === 'submissions' && <SubmissionsViewer submissions={submissions} />}
      </main>
    </div>
  );
}
