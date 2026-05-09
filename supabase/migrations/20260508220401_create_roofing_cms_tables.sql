
/*
  # Roofing Business CMS - Initial Schema

  ## Tables Created
  1. `site_content` - Key/value store for editable site text blocks and media URLs
     - `id` (uuid, pk)
     - `section` (text) - e.g. 'hero', 'services', 'contact'
     - `key` (text) - unique identifier within section
     - `value` (text) - the content value
     - `updated_at` (timestamptz)

  2. `announcements` - News/announcements shown on the landing page
     - `id` (uuid, pk)
     - `title` (text)
     - `body` (text)
     - `published` (boolean) - only published items show on public page
     - `created_at` (timestamptz)
     - `updated_at` (timestamptz)

  3. `contact_submissions` - Stores validated contact form submissions
     - `id` (uuid, pk)
     - `name` (text)
     - `email` (text)
     - `phone` (text, nullable)
     - `message` (text)
     - `created_at` (timestamptz)

  ## Security
  - RLS enabled on all tables
  - Public can SELECT published announcements and site_content (read-only)
  - Public can INSERT contact_submissions
  - Only authenticated users (admin) can INSERT/UPDATE/DELETE all tables
*/

-- site_content table
CREATE TABLE IF NOT EXISTS site_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  section text NOT NULL,
  key text NOT NULL,
  value text NOT NULL DEFAULT '',
  updated_at timestamptz DEFAULT now(),
  UNIQUE (section, key)
);

ALTER TABLE site_content ENABLE ROW LEVEL SECURITY;

-- Public can read all site content
CREATE POLICY "Public can read site content"
  ON site_content FOR SELECT
  TO anon, authenticated
  USING (true);

-- Only authenticated users can insert site content
CREATE POLICY "Authenticated users can insert site content"
  ON site_content FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Only authenticated users can update site content
CREATE POLICY "Authenticated users can update site content"
  ON site_content FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Only authenticated users can delete site content
CREATE POLICY "Authenticated users can delete site content"
  ON site_content FOR DELETE
  TO authenticated
  USING (true);

-- announcements table
CREATE TABLE IF NOT EXISTS announcements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  body text NOT NULL,
  published boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;

-- Public can only read published announcements
CREATE POLICY "Public can read published announcements"
  ON announcements FOR SELECT
  TO anon, authenticated
  USING (published = true);

-- Authenticated users can insert announcements
CREATE POLICY "Authenticated users can insert announcements"
  ON announcements FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Authenticated users can update any announcement
CREATE POLICY "Authenticated users can update announcements"
  ON announcements FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Authenticated users can delete announcements
CREATE POLICY "Authenticated users can delete announcements"
  ON announcements FOR DELETE
  TO authenticated
  USING (true);

-- contact_submissions table
CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Anyone can submit a contact form
CREATE POLICY "Anyone can submit contact form"
  ON contact_submissions FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Only authenticated users can read contact submissions
CREATE POLICY "Authenticated users can read contact submissions"
  ON contact_submissions FOR SELECT
  TO authenticated
  USING (true);

-- Seed initial site content so the admin panel has something to edit
INSERT INTO site_content (section, key, value) VALUES
  ('hero', 'headline', 'Cleveland''s Trusted Roofing Experts'),
  ('hero', 'subheadline', 'Serving Greater Cleveland & the Tri-State Area with Expert Roofing Repairs Since 1989'),
  ('hero', 'cta_primary', 'Get a Free Estimate'),
  ('hero', 'cta_secondary', 'View Our Services'),
  ('hero', 'image_url', 'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg'),
  ('services', 'section_title', 'Our Services'),
  ('services', 'section_subtitle', 'Professional roofing solutions backed by decades of experience'),
  ('about', 'headline', 'Family-Owned. Community-Trusted.'),
  ('about', 'body', 'For over three decades, our family has protected Cleveland homes from the region''s toughest weather. We combine old-world craftsmanship with modern materials to deliver roofing that lasts.'),
  ('about', 'image_url', 'https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg')
ON CONFLICT (section, key) DO NOTHING;

-- Seed a sample announcement
INSERT INTO announcements (title, body, published) VALUES
  ('Spring Roof Inspection Specials', 'Take advantage of our spring inspection deals. Call us today to schedule your free estimate before the busy season!', true),
  ('Now Serving Akron & Canton Areas', 'We are excited to announce that we have expanded our service territory to include Akron, Canton, and surrounding communities.', true)
ON CONFLICT DO NOTHING;
