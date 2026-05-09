export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export interface Database {
  public: {
    Tables: {
      site_content: {
        Row: { id: string; section: string; key: string; value: string; updated_at: string };
        Insert: { section: string; key: string; value: string };
        Update: { value?: string; updated_at?: string };
      };
      announcements: {
        Row: { id: string; title: string; body: string; published: boolean; created_at: string; updated_at: string };
        Insert: { title: string; body: string; published?: boolean };
        Update: { title?: string; body?: string; published?: boolean; updated_at?: string };
      };
      contact_submissions: {
        Row: { id: string; name: string; email: string; phone: string | null; message: string; created_at: string };
        Insert: { name: string; email: string; phone?: string | null; message: string };
        Update: never;
      };
    };
  };
}

export type SiteContent = Database['public']['Tables']['site_content']['Row'];
export type Announcement = Database['public']['Tables']['announcements']['Row'];
export type ContactSubmission = Database['public']['Tables']['contact_submissions']['Row'];
