import { supabase } from '@/lib/supabase';
import Navbar from '@/components/landing/Navbar';
import Hero from '@/components/landing/Hero';
import Services from '@/components/landing/Services';
import About from '@/components/landing/About';
import News from '@/components/landing/News';
import Contact from '@/components/landing/Contact';
import Footer from '@/components/landing/Footer';
import type { Announcement, SiteContent } from '@/lib/database.types';

// Revalidate every 60 seconds so CMS edits appear quickly without a full rebuild
export const revalidate = 60;

async function getSiteContent(): Promise<Record<string, Record<string, string>>> {
  try {
    const { data, error } = await supabase.from('site_content').select('*');
    if (error) throw error;
    // Transform flat rows into a nested { section: { key: value } } map
    return (data as SiteContent[]).reduce<Record<string, Record<string, string>>>((acc, row) => {
      (acc[row.section] ??= {})[row.key] = row.value;
      return acc;
    }, {});
  } catch {
    return {};
  }
}

async function getAnnouncements(): Promise<Announcement[]> {
  try {
    const { data, error } = await supabase
      .from('announcements')
      .select('*')
      .eq('published', true)
      .order('created_at', { ascending: false })
      .limit(6);
    if (error) throw error;
    return data ?? [];
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const [content, announcements] = await Promise.all([getSiteContent(), getAnnouncements()]);

  return (
    <>
      <Navbar />
      <main>
        <Hero content={content['hero'] ?? {}} />
        <Services content={content['services'] ?? {}} />
        <About content={content['about'] ?? {}} />
        <News announcements={announcements} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
