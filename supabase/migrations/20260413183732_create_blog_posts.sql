/*
  # Create blog posts table

  ## Summary
  Creates the blog_posts table to store football blog articles.

  ## New Tables
  - `blog_posts`
    - `id` (uuid, primary key)
    - `title` (text) - Article headline
    - `excerpt` (text) - Short summary shown in listing
    - `content` (text) - Full article body
    - `author` (text) - Author name
    - `category` (text) - Category tag (e.g. Transfers, Analysis, Champions League)
    - `image_url` (text) - Hero image URL
    - `created_at` (timestamptz) - Publication time

  ## Security
  - RLS enabled
  - Public SELECT policy (blog is publicly readable)
  - Authenticated INSERT/UPDATE/DELETE policy
*/

CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL DEFAULT '',
  excerpt text NOT NULL DEFAULT '',
  content text NOT NULL DEFAULT '',
  author text NOT NULL DEFAULT 'Editor',
  category text NOT NULL DEFAULT 'General',
  image_url text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read blog posts"
  ON blog_posts FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can create blog posts"
  ON blog_posts FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update blog posts"
  ON blog_posts FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete blog posts"
  ON blog_posts FOR DELETE
  TO authenticated
  USING (true);
